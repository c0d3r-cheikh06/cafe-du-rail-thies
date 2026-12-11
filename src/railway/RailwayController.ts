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

export class RailwayController {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private textures: ProceduralTextureSet;
  private track: RailwayTrackAssembly;
  private loco: LocomotiveAssembly;

  private isMobile: boolean;
  private reducedMotion: boolean;
  private rafId: number | null = null;
  private disposed = false;
  private active = true;

  private targetScroll = 0;
  private smoothScroll = 0;
  private currentU = 0.34;
  private wheelRotation = 0;
  private lastTimestamp = 0;

  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpTan = new THREE.Vector3();
  private readonly tmpFront = new THREE.Vector3();
  private readonly tmpRear = new THREE.Vector3();
  private readonly tmpFrontTan = new THREE.Vector3();
  private readonly tmpRearTan = new THREE.Vector3();
  private readonly tmpCamPos = new THREE.Vector3();
  private readonly tmpCamTarget = new THREE.Vector3();
  private readonly onContextLostHandler: (e: Event) => void;
  private readonly onResizeHandler: () => void;

  constructor(opts: RailwayControllerOptions) {
    this.isMobile = window.innerWidth < 768;
    this.reducedMotion = opts.reducedMotion;

    this.renderer = new THREE.WebGLRenderer({
      canvas: opts.canvas,
      antialias: !this.isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.25 : 1.6));
    this.renderer.setSize(opts.canvas.clientWidth || window.innerWidth, opts.canvas.clientHeight || window.innerHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;
    this.renderer.shadowMap.enabled = !this.isMobile;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x13292d);
    this.scene.fog = new THREE.FogExp2(0x13292d, 0.015);

    const aspect = (opts.canvas.clientWidth || window.innerWidth) / Math.max(1, opts.canvas.clientHeight || window.innerHeight);
    this.camera = new THREE.PerspectiveCamera(this.isMobile ? 48 : 38, aspect, 0.25, 160);

    // Éclairage crépusculaire / heure dorée à Thiès orienté vers le flanc et la face avant visibles
    const hemi = new THREE.HemisphereLight(0xb2e4ec, 0x453426, 1.7);
    this.scene.add(hemi);

    const keySun = new THREE.DirectionalLight(0xffe5bd, 3.0);
    keySun.position.set(-18, 18, 22);
    if (!this.isMobile) {
      keySun.castShadow = true;
      keySun.shadow.mapSize.set(1024, 1024);
      keySun.shadow.camera.near = 2;
      keySun.shadow.camera.far = 65;
      keySun.shadow.camera.left = -22;
      keySun.shadow.camera.right = 22;
      keySun.shadow.camera.top = 22;
      keySun.shadow.camera.bottom = -22;
      keySun.shadow.bias = -0.0008;
    }
    this.scene.add(keySun);

    const fillSky = new THREE.DirectionalLight(0x63cbe0, 1.5);
    fillSky.position.set(18, 10, -10);
    this.scene.add(fillSky);

    const warmFrontFill = new THREE.DirectionalLight(0xffdba4, 1.65);
    warmFrontFill.position.set(4, 7, 32);
    this.scene.add(warmFrontFill);

    this.textures = createProceduralTextures(this.isMobile);
    this.track = buildMetricRailwayTrack(this.textures, this.isMobile);
    this.scene.add(this.track.group);

    this.loco = buildAlsthomLocomotive(this.textures, !this.isMobile);
    this.scene.add(this.loco.root);

    this.onContextLostHandler = (e: Event) => {
      e.preventDefault();
      this.pause();
      opts.onContextLost?.();
    };
    opts.canvas.addEventListener('webglcontextlost', this.onContextLostHandler);

    this.onResizeHandler = () => this.resize();
    window.addEventListener('resize', this.onResizeHandler);

    // Position initiale immédiate
    this.applySceneAtProgress(0, 0);
    this.renderer.render(this.scene, this.camera);
    opts.onReady?.();

    if (!this.reducedMotion) {
      this.startLoop();
    }
  }

  public setScrollProgress(p: number) {
    this.targetScroll = Math.min(1, Math.max(0, p));
    if (this.reducedMotion && !this.disposed) {
      this.applySceneAtProgress(this.targetScroll, 0);
      this.renderer.render(this.scene, this.camera);
    }
  }

  public setActive(isActive: boolean) {
    if (this.active === isActive) return;
    this.active = isActive;
    if (this.active && !this.reducedMotion && !this.disposed) {
      this.lastTimestamp = performance.now();
      this.startLoop();
    } else if (!this.active) {
      this.pause();
    }
  }

  public resize() {
    if (this.disposed) return;
    const canvas = this.renderer.domElement;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (w <= 0 || h <= 0) return;

    this.isMobile = w < 768;
    this.camera.fov = this.isMobile ? 46 : 40;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    if (this.reducedMotion || !this.active) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private startLoop() {
    if (this.rafId !== null || this.disposed) return;
    this.lastTimestamp = performance.now();
    const tick = (now: number) => {
      if (this.disposed || !this.active) {
        this.rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTimestamp) / 1000));
      this.lastTimestamp = now;

      // Inertie ferroviaire douce entre scroll brut et état lissé
      const lerpAlpha = 1 - Math.exp(-5.2 * dt);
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

  private applySceneAtProgress(p: number, dt: number) {
    // Progression de la locomotive sur la courbe [0.34 -> 0.86]
    // p=0..0.18 (Hero): approche gracieuse vers 0.44
    // p=0.18..0.58 (Escale -> Histoire): passage devant le quai THIÈS (0.56) vers 0.65
    // p=0.58..1.00 (Menu -> Fin): s'éloigne en douceur vers 0.86 pour dégager la vue
    const targetU = THREE.MathUtils.clamp(0.35 + p * 0.56, 0.2, 0.9);
    const prevU = this.currentU;
    this.currentU = dt > 0 ? this.currentU + (targetU - this.currentU) * (1 - Math.exp(-6.0 * dt)) : targetU;

    const deltaDist = (this.currentU - prevU) * this.track.curveLength;
    this.wheelRotation += deltaDist / this.loco.wheelRadius;

    // 1. Placement et tangente de la caisse principale
    this.track.curve.getPointAt(this.currentU, this.tmpPos);
    this.track.curve.getTangentAt(this.currentU, this.tmpTan);
    const bodyYaw = Math.atan2(this.tmpTan.x, this.tmpTan.z);

    this.loco.root.position.set(this.tmpPos.x, 0, this.tmpPos.z);
    this.loco.root.rotation.set(0, bodyYaw, 0);

    // 2. Orientation indépendante des bogies avant & arrière sur la courbure
    const uOffset = this.loco.bogieSpacingHalf / this.track.curveLength;
    const uFront = THREE.MathUtils.clamp(this.currentU + uOffset, 0.01, 0.99);
    const uRear = THREE.MathUtils.clamp(this.currentU - uOffset, 0.01, 0.99);

    this.track.curve.getPointAt(uFront, this.tmpFront);
    this.track.curve.getTangentAt(uFront, this.tmpFrontTan);
    this.track.curve.getPointAt(uRear, this.tmpRear);
    this.track.curve.getTangentAt(uRear, this.tmpRearTan);

    const frontYaw = Math.atan2(this.tmpFrontTan.x, this.tmpFrontTan.z);
    const rearYaw = Math.atan2(this.tmpRearTan.x, this.tmpRearTan.z);
    this.loco.frontBogie.rotation.y = frontYaw - bodyYaw;
    this.loco.rearBogie.rotation.y = rearYaw - bodyYaw;

    // 3. Rotation synchronisée des 4 essieux
    for (let i = 0; i < this.loco.wheels.length; i++) {
      this.loco.wheels[i].rotation.x = this.wheelRotation;
    }

    // 4. Chorégraphie de caméra cinématographique selon les actes narratifs
    const rightVec = new THREE.Vector3(-this.tmpTan.z, 0, this.tmpTan.x).normalize();

    if (p < 0.22) {
      // Acte I (Accueil) : vue 3/4 avant lumineuse, cadrant la locomotive nettement à droite
      // sur desktop, et dans le tiers bas sur mobile pour dégager toute la typographie.
      const k = p / 0.22;
      const distAhead = THREE.MathUtils.lerp(this.isMobile ? 16.5 : 16.2, 13.8, k);
      const sideShift = THREE.MathUtils.lerp(this.isMobile ? 6.2 : 9.4, 10.6, k);
      const camH = THREE.MathUtils.lerp(this.isMobile ? 4.8 : 3.9, 4.8, k);

      this.tmpCamPos
        .copy(this.tmpPos)
        .addScaledVector(this.tmpTan, distAhead)
        .addScaledVector(rightVec, -sideShift);
      this.tmpCamPos.y = camH;

      // Décaler la visée vers la gauche écran (+rightVec) afin de placer la locomotive
      // dans la moitié droite du cadre sur desktop, totalement dégagée des textes.
      this.tmpCamTarget
        .copy(this.tmpPos)
        .addScaledVector(rightVec, this.isMobile ? 0.3 : 3.9)
        .addScaledVector(this.tmpTan, this.isMobile ? -0.6 : 0.4);
      this.tmpCamTarget.y = this.isMobile ? 2.9 : 1.75;
    } else if (p < 0.62) {
      // Acte II (L'Escale -> L'Histoire) : travelling latéral trois-quarts/profil
      // passant la borne « THIÈS · QUAI D'ESCALE »
      const k = (p - 0.22) / 0.40;
      const sideDist = THREE.MathUtils.lerp(11.8, 13.5, k);
      const aheadOffset = THREE.MathUtils.lerp(6.4, -1.8, k);
      const camH = THREE.MathUtils.lerp(4.1, 3.0, k);

      this.tmpCamPos
        .copy(this.tmpPos)
        .addScaledVector(rightVec, -sideDist)
        .addScaledVector(this.tmpTan, aheadOffset);
      this.tmpCamPos.y = camH;

      this.tmpCamTarget
        .copy(this.tmpPos)
        .addScaledVector(this.tmpTan, 0.5);
      this.tmpCamTarget.y = 1.7;
    } else {
      // Acte III (Carte & suite) : prise de hauteur et éloignement doux
      const k = Math.min(1, (p - 0.62) / 0.25);
      this.tmpCamPos
        .copy(this.tmpPos)
        .addScaledVector(rightVec, -THREE.MathUtils.lerp(13.8, 22, k))
        .addScaledVector(this.tmpTan, -THREE.MathUtils.lerp(2.8, 12, k));
      this.tmpCamPos.y = THREE.MathUtils.lerp(3.1, 7.5, k);

      this.tmpCamTarget.copy(this.tmpPos).addScaledVector(this.tmpTan, 3);
      this.tmpCamTarget.y = 1.8;
    }

    this.camera.position.copy(this.tmpCamPos);
    this.camera.lookAt(this.tmpCamTarget);
  }

  public dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.pause();
    window.removeEventListener('resize', this.onResizeHandler);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLostHandler);
    this.loco.dispose();
    this.track.dispose();
    this.textures.dispose();
    this.renderer.dispose();
  }
}
