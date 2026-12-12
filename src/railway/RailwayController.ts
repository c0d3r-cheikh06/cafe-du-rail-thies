import * as THREE from 'three';
import { buildAlsthomLocomotive, type LocomotiveAssembly } from './locomotive';
import { buildMetricRailwayTrack, type RailwayTrackAssembly } from './track';
import { createProceduralTextures, type ProceduralTextureSet } from './textures';

export interface RailwayControllerOptions {
  canvas: HTMLCanvasElement;
  reducedMotion: boolean;
  onReady?: () => void;
  onContextLost?: () => void;
}

interface CameraShot {
  p: number;
  distAhead: number;
  sideShift: number;
  camH: number;
  targetRightShift: number;
  targetTanShift: number;
  targetY: number;
  viewYOffset: number;
}

/**
 * Contrôleur ferroviaire persistant V2 :
 * - Trajectoire continue 0% -> 100% jusqu'à l'arrêt complet devant le Terminus Café du Rail
 * - Chorégraphie caméra adaptée par section (dégagement gauche, droite, bande centrale, terminus)
 * - Rotation des 8 roues strictement proportionnelle à la distance parcourue, rotation des ventilateurs
 * - Même narration sur ordinateur et mobile, respect strict de prefers-reduced-motion
 */
export class RailwayController {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private textures: ProceduralTextureSet;
  private track: RailwayTrackAssembly;
  private loco: LocomotiveAssembly;

  private isMobile: boolean;
  private isPortraitCorridor: boolean;
  private lastAppliedViewOffsetY: number | null = null;
  private reducedMotion: boolean;
  private rafId: number | null = null;
  private disposed = false;
  private tabVisible = true;

  private targetScroll = 0;
  private smoothScroll = 0;
  private currentU = 0.16;
  private wheelRotation = 0;
  private fanAngle = 0;
  private lastTimestamp = 0;

  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpTan = new THREE.Vector3();
  private readonly tmpFront = new THREE.Vector3();
  private readonly tmpRear = new THREE.Vector3();
  private readonly tmpFrontTan = new THREE.Vector3();
  private readonly tmpRearTan = new THREE.Vector3();
  private readonly tmpCamPos = new THREE.Vector3();
  private readonly tmpCamTarget = new THREE.Vector3();
  private readonly rightVec = new THREE.Vector3();

  private readonly onContextLostHandler: (e: Event) => void;
  private readonly onResizeHandler: () => void;
  private readonly onVisibilityHandler: () => void;

  constructor(opts: RailwayControllerOptions) {
    this.isMobile = window.innerWidth < 768;
    this.isPortraitCorridor = window.innerWidth < 980;
    this.reducedMotion = opts.reducedMotion;

    this.renderer = new THREE.WebGLRenderer({
      canvas: opts.canvas,
      antialias: !this.isMobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.25 : 1.6));
    this.renderer.setSize(
      opts.canvas.clientWidth || window.innerWidth,
      opts.canvas.clientHeight || window.innerHeight,
      false
    );
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;
    this.renderer.shadowMap.enabled = !this.isMobile;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x163137);
    this.scene.fog = new THREE.FogExp2(0x1b373c, 0.0115);

    const aspect =
      (opts.canvas.clientWidth || window.innerWidth) /
      Math.max(1, opts.canvas.clientHeight || window.innerHeight);
    const initialFov = this.isMobile ? 58 : this.isPortraitCorridor ? 48 : 38;
    this.camera = new THREE.PerspectiveCamera(initialFov, aspect, 0.25, 290);

    // Éclairage multi-plans équilibré : ciel sahélien, soleil couchant doré, remplissage doux
    const hemi = new THREE.HemisphereLight(0xbbe6ee, 0x4c3929, 1.65);
    this.scene.add(hemi);

    const keySun = new THREE.DirectionalLight(0xffe1b0, 3.0);
    keySun.position.set(-28, 22, 18);
    if (!this.isMobile) {
      keySun.castShadow = true;
      keySun.shadow.mapSize.set(1024, 1024);
      keySun.shadow.camera.near = 2;
      keySun.shadow.camera.far = 90;
      keySun.shadow.camera.left = -26;
      keySun.shadow.camera.right = 26;
      keySun.shadow.camera.top = 26;
      keySun.shadow.camera.bottom = -26;
      keySun.shadow.bias = -0.0008;
    }
    this.scene.add(keySun);

    const rimTeal = new THREE.DirectionalLight(0x7acbd8, 0.95);
    rimTeal.position.set(24, 12, -18);
    this.scene.add(rimTeal);

    const frontWarm = new THREE.DirectionalLight(0xffddb0, 1.25);
    frontWarm.position.set(10, 8, 42);
    this.scene.add(frontWarm);

    this.textures = createProceduralTextures(this.isMobile);
    this.track = buildMetricRailwayTrack(this.textures, this.isMobile);
    this.scene.add(this.track.group);

    this.loco = buildAlsthomLocomotive(this.textures, !this.isMobile, this.isMobile);
    this.scene.add(this.loco.root);

    this.onContextLostHandler = (e: Event) => {
      e.preventDefault();
      this.pause();
      opts.onContextLost?.();
    };
    opts.canvas.addEventListener('webglcontextlost', this.onContextLostHandler);

    this.onResizeHandler = () => this.resize();
    window.addEventListener('resize', this.onResizeHandler);

    this.onVisibilityHandler = () => {
      this.tabVisible = document.visibilityState === 'visible';
      if (this.tabVisible && !this.reducedMotion && !this.disposed) {
        this.lastTimestamp = performance.now();
        this.startLoop();
      } else if (!this.tabVisible) {
        this.pause();
      }
    };
    document.addEventListener('visibilitychange', this.onVisibilityHandler);

    this.applySceneAtProgress(0, 0);
    this.renderer.render(this.scene, this.camera);
    opts.onReady?.();

    if (!this.reducedMotion) {
      this.startLoop();
    }
  }

  public setScrollProgress(p: number) {
    this.targetScroll = THREE.MathUtils.clamp(p, 0, 1);
    if (this.reducedMotion && !this.disposed) {
      this.smoothScroll = this.targetScroll;
      this.applySceneAtProgress(this.smoothScroll, 0);
      this.renderer.render(this.scene, this.camera);
    }
  }

  public resize() {
    if (this.disposed) return;
    const canvas = this.renderer.domElement;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (w <= 0 || h <= 0) return;

    this.isMobile = w < 768;
    this.isPortraitCorridor = w < 980;
    this.camera.fov = this.isMobile ? 58 : this.isPortraitCorridor ? 48 : 38;
    this.camera.aspect = w / h;
    this.lastAppliedViewOffsetY = null;
    this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.applySceneAtProgress(this.smoothScroll, 0);
    if (this.reducedMotion || !this.tabVisible) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private startLoop() {
    if (this.rafId !== null || this.disposed || !this.tabVisible) return;
    this.lastTimestamp = performance.now();
    const tick = (now: number) => {
      if (this.disposed || !this.tabVisible) {
        this.rafId = null;
        return;
      }
      const rawDt = Math.max(0.001, (now - this.lastTimestamp) / 1000);
      const dt = Math.min(0.18, rawDt);
      this.lastTimestamp = now;

      // Lissage inertiel continu indépendant des ralentissements ponctuels (scroll rapide ou logiciel)
      const lerpAlpha = 1 - Math.exp(-7.5 * dt);
      this.smoothScroll += (this.targetScroll - this.smoothScroll) * lerpAlpha;

      this.applySceneAtProgress(this.smoothScroll, dt);
      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private pause() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  /**
   * Courbe d'avancement avec décélération progressive à l'approche du Terminus (p > 0.85)
   */
  private mapScrollToTrackU(p: number): number {
    const startU = 0.16;
    const endU = this.track.terminusU; // 0.895 (devant le heurtoir du Terminus)
    if (p <= 0.85) {
      const k = p / 0.85;
      return THREE.MathUtils.lerp(startU, endU - 0.055, k);
    }
    // Freinage quadratique doux entre 85% et 100%
    const t = (p - 0.85) / 0.15;
    const easedBrake = 1 - Math.pow(1 - t, 2.4);
    return THREE.MathUtils.lerp(endU - 0.055, endU, easedBrake);
  }

  private interpolateCameraShot(p: number): CameraShot {
    const desktopShots: CameraShot[] = [
      // 0% Départ / Accueil : contre-plongée 3/4 avant, locomotive campée dans la moitié droite
      { p: 0.00, distAhead: 15.5, sideShift: 9.2, camH: 3.1, targetRightShift: 3.6, targetTanShift: 0.3, targetY: 1.65, viewYOffset: 0 },
      // 18% L'Escale : voie ouverte à droite (contenu ivoire à gauche) -> train cadré à droite
      { p: 0.18, distAhead: 12.8, sideShift: 11.2, camH: 4.1, targetRightShift: 4.5, targetTanShift: 0.5, targetY: 1.75, viewYOffset: 0 },
      // 35% Histoire : grand travelling latéral plein profil passant devant « THIÈS · KM 70 »
      { p: 0.35, distAhead: 2.2, sideShift: 13.8, camH: 3.2, targetRightShift: 0.0, targetTanShift: 0.2, targetY: 1.72, viewYOffset: 0 },
      // 52% La Carte : plan 3/4 gauche (feuillet carte à droite -> train décalé à GAUCHE du cadre!)
      { p: 0.52, distAhead: 11.6, sideShift: 10.0, camH: 4.5, targetRightShift: -4.1, targetTanShift: 0.4, targetY: 1.80, viewYOffset: 0 },
      // 66% Concept Store : vue arrière 3/4 dorée côté droit (atelier bois à gauche -> train à DROITE!)
      { p: 0.66, distAhead: -11.5, sideShift: 10.2, camH: 3.6, targetRightShift: 3.8, targetTanShift: -0.4, targetY: 1.75, viewYOffset: 0 },
      // 78% Galerie : vue plongeante diagonale large sur le convoi
      { p: 0.78, distAhead: -9.8, sideShift: 13.2, camH: 5.4, targetRightShift: 0.0, targetTanShift: 0.2, targetY: 1.65, viewYOffset: 0 },
      // 89% Réservation : approche du quai côté gauche pendant la saisie du billet à droite
      { p: 0.89, distAhead: 13.4, sideShift: 9.8, camH: 4.2, targetRightShift: -3.9, targetTanShift: 1.0, targetY: 1.80, viewYOffset: 0 },
      // 100% Terminus : plan final majestueux centré dans le couloir droit (50%..95%) avec enseigne « LE CAFÉ DU RAIL » et heurtoir entièrement dégagés
      { p: 1.00, distAhead: 17.5, sideShift: 12.8, camH: 4.1, targetRightShift: 8.2, targetTanShift: 2.2, targetY: 2.15, viewYOffset: 0 },
    ];

    const portraitShots: CameraShot[] = [
      // 0% Accueil mobile/tablette : viewYOffset -0.27 place la locomotive bien sous les boutons d'action
      { p: 0.00, distAhead: 17.5, sideShift: 15.2, camH: 4.6, targetRightShift: 0.0, targetTanShift: 0.0, targetY: 1.75, viewYOffset: -0.27 },
      // 18% L'Escale : fenêtre scénique centrée entre L'Escale et L'Histoire -> vue complète caisse + rails
      { p: 0.18, distAhead: 15.4, sideShift: 16.0, camH: 4.6, targetRightShift: 0.0, targetTanShift: 0.2, targetY: 1.65, viewYOffset: 0.08 },
      // 35% Histoire : baie panoramique centrale plein profil
      { p: 0.35, distAhead: 2.0, sideShift: 18.8, camH: 3.6, targetRightShift: 0.0, targetTanShift: 0.0, targetY: 1.70, viewYOffset: 0.05 },
      // 52% La Carte : fenêtre scénique supérieure mobile (train + rails entiers visibles)
      { p: 0.52, distAhead: 15.2, sideShift: 16.0, camH: 4.7, targetRightShift: 0.0, targetTanShift: 0.2, targetY: 1.55, viewYOffset: 0.25 },
      // 66% Concept Store : vue arrière 3/4 dorée dans la fenêtre haute
      { p: 0.66, distAhead: -15.0, sideShift: 16.2, camH: 4.4, targetRightShift: 0.0, targetTanShift: -0.2, targetY: 1.55, viewYOffset: 0.25 },
      // 78% Galerie : vue plongeante diagonale
      { p: 0.78, distAhead: -12.5, sideShift: 17.4, camH: 5.0, targetRightShift: 0.0, targetTanShift: 0.2, targetY: 1.70, viewYOffset: 0.10 },
      // 89% Réservation : approche du quai dans la fenêtre haute
      { p: 0.89, distAhead: 15.8, sideShift: 15.8, camH: 4.6, targetRightShift: 0.0, targetTanShift: 0.8, targetY: 1.65, viewYOffset: 0.25 },
      // 100% Terminus mobile : locomotive arrêtée + enseigne « LE CAFÉ DU RAIL » entièrement dégagés en haut
      { p: 1.00, distAhead: 17.2, sideShift: 16.8, camH: 4.8, targetRightShift: 1.8, targetTanShift: 1.4, targetY: 2.05, viewYOffset: 0.24 },
    ];

    const shots = this.isPortraitCorridor ? portraitShots : desktopShots;
    for (let i = 0; i < shots.length - 1; i++) {
      const a = shots[i];
      const b = shots[i + 1];
      if (p <= b.p) {
        const rawT = THREE.MathUtils.clamp((p - a.p) / Math.max(0.0001, b.p - a.p), 0, 1);
        // Smoothstep pour transitions de caméra organiques sans à-coups
        const t = rawT * rawT * (3 - 2 * rawT);
        return {
          p,
          distAhead: THREE.MathUtils.lerp(a.distAhead, b.distAhead, t),
          sideShift: THREE.MathUtils.lerp(a.sideShift, b.sideShift, t),
          camH: THREE.MathUtils.lerp(a.camH, b.camH, t),
          targetRightShift: THREE.MathUtils.lerp(a.targetRightShift, b.targetRightShift, t),
          targetTanShift: THREE.MathUtils.lerp(a.targetTanShift, b.targetTanShift, t),
          targetY: THREE.MathUtils.lerp(a.targetY, b.targetY, t),
          viewYOffset: THREE.MathUtils.lerp(a.viewYOffset, b.viewYOffset, t),
        };
      }
    }
    return shots[shots.length - 1];
  }

  private applySceneAtProgress(p: number, dt: number) {
    const targetU = this.mapScrollToTrackU(p);
    const prevU = this.currentU;
    this.currentU =
      dt > 0 ? this.currentU + (targetU - this.currentU) * (1 - Math.exp(-8.0 * dt)) : targetU;

    const deltaDist = (this.currentU - prevU) * this.track.curveLength;
    this.wheelRotation += deltaDist / this.loco.wheelRadius;

    // 1. Placement & tangente de la caisse
    this.track.curve.getPointAt(this.currentU, this.tmpPos);
    this.track.curve.getTangentAt(this.currentU, this.tmpTan);
    const bodyYaw = Math.atan2(this.tmpTan.x, this.tmpTan.z);

    // Légère suspension vivante proportionnelle à la vitesse (nulle à l'arrêt au terminus)
    const speedMetric = dt > 0 ? Math.abs(deltaDist / dt) : 0;
    const microPitch = Math.sin(this.wheelRotation * 1.5) * Math.min(0.004, speedMetric * 0.0004);
    this.loco.root.position.set(this.tmpPos.x, 0, this.tmpPos.z);
    this.loco.root.rotation.set(microPitch, bodyYaw, 0);

    // 2. Orientation indépendante des bogies sur la courbe
    const uOffset = this.loco.bogieSpacingHalf / this.track.curveLength;
    const uFront = THREE.MathUtils.clamp(this.currentU + uOffset, 0.01, 0.99);
    const uRear = THREE.MathUtils.clamp(this.currentU - uOffset, 0.01, 0.99);

    this.track.curve.getPointAt(uFront, this.tmpFront);
    this.track.curve.getTangentAt(uFront, this.tmpFrontTan);
    this.track.curve.getPointAt(uRear, this.tmpRear);
    this.track.curve.getTangentAt(uRear, this.tmpRearTan);

    this.loco.frontBogie.rotation.y = Math.atan2(this.tmpFrontTan.x, this.tmpFrontTan.z) - bodyYaw;
    this.loco.rearBogie.rotation.y = Math.atan2(this.tmpRearTan.x, this.tmpRearTan.z) - bodyYaw;

    // 3. Rotation exacte des 4 essieux (8 roues)
    for (let i = 0; i < this.loco.wheels.length; i++) {
      this.loco.wheels[i].rotation.x = this.wheelRotation;
    }

    // 4. Rotation des ventilateurs de toiture (ralentissement doux au terminus)
    if (dt > 0) {
      const fanRate = p > 0.94 ? THREE.MathUtils.lerp(4.5, 0.8, (p - 0.94) / 0.06) : 4.5 + Math.min(4, speedMetric * 0.25);
      this.fanAngle += fanRate * dt;
      for (let i = 0; i < this.loco.coolingFans.length; i++) {
        this.loco.coolingFans[i].rotation.y = this.fanAngle * (i % 2 === 0 ? 1 : -1);
      }
    }

    // 5. Modulation douce des phares au Terminus (veille chaleureuse à l'arrivée)
    const arrivalFactor = THREE.MathUtils.clamp((p - 0.92) / 0.08, 0, 1);
    this.loco.headlightBeam.intensity = THREE.MathUtils.lerp(24, 6, arrivalFactor);
    this.loco.headlightMat.emissiveIntensity = THREE.MathUtils.lerp(2.5, 1.1, arrivalFactor);
    (this.loco.headlightCone.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
      0.055,
      0.015,
      arrivalFactor
    );

    // 6. Placement continu de la caméra + décalage optique doux sur mobile/tablette
    const shot = this.interpolateCameraShot(p);
    const canvasW = this.renderer.domElement.clientWidth || window.innerWidth;
    const canvasH = this.renderer.domElement.clientHeight || window.innerHeight;
    if (Math.abs(shot.viewYOffset) > 0.002 && canvasW > 0 && canvasH > 0) {
      const offsetY = Math.round(canvasH * shot.viewYOffset);
      if (this.lastAppliedViewOffsetY !== offsetY) {
        this.camera.setViewOffset(canvasW, canvasH, 0, offsetY, canvasW, canvasH);
        this.lastAppliedViewOffsetY = offsetY;
      }
    } else if (this.lastAppliedViewOffsetY !== null) {
      this.camera.clearViewOffset();
      this.lastAppliedViewOffsetY = null;
    }

    this.rightVec.set(-this.tmpTan.z, 0, this.tmpTan.x).normalize();

    this.tmpCamPos
      .copy(this.tmpPos)
      .addScaledVector(this.tmpTan, shot.distAhead)
      .addScaledVector(this.rightVec, -shot.sideShift);
    this.tmpCamPos.y = shot.camH;

    this.tmpCamTarget
      .copy(this.tmpPos)
      .addScaledVector(this.rightVec, shot.targetRightShift)
      .addScaledVector(this.tmpTan, shot.targetTanShift);
    this.tmpCamTarget.y = shot.targetY;

    this.camera.position.copy(this.tmpCamPos);
    this.camera.lookAt(this.tmpCamTarget);
  }

  public dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.pause();
    window.removeEventListener('resize', this.onResizeHandler);
    document.removeEventListener('visibilitychange', this.onVisibilityHandler);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLostHandler);
    this.loco.dispose();
    this.track.dispose();
    this.textures.dispose();
    this.renderer.dispose();
  }
}
