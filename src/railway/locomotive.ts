import * as THREE from 'three';
import type { ProceduralTextureSet } from './textures';

export interface LocomotiveAssembly {
  root: THREE.Group;
  frontBogie: THREE.Group;
  rearBogie: THREE.Group;
  wheels: THREE.Object3D[];
  coolingFans: THREE.Object3D[];
  headlightBeam: THREE.SpotLight;
  headlightCone: THREE.Mesh;
  headlightMat: THREE.MeshStandardMaterial;
  wheelRadius: number;
  bogieSpacingHalf: number;
  dispose: () => void;
}

/**
 * Locomotive diesel-électrique à voie métrique (1 000 mm) inspirée des séries
 * Alsthom (BB 1100 / AD12B) du réseau Dakar–Niger via Thiès.
 * Construction multi-couches PBR sans surfaces planes simplifiées :
 * - Capots à épaules courbes, portes encadrées à charnières, persiennes inclinées 3D
 * - Cabine avec vitrages physiques semi-transparents, essuie-glaces et pupitre éclairé
 * - Bogies Bo'Bo' sculptés avec ressorts hélicoïdaux, amortisseurs, sablières et sabots de frein
 * - 8 roues ferroviaires tournées (LatheGeometry) posées exactement sur le champignon (y = 0.30)
 */
export function buildAlsthomLocomotive(
  textures: ProceduralTextureSet,
  castShadows: boolean,
  isMobile: boolean
): LocomotiveAssembly {
  const root = new THREE.Group();
  root.name = 'AlsthomMetricLocomotiveV2';

  const wheelRadius = 0.44;
  const railTopY = 0.30; // Sommet exact du rail I extrudé
  const axleY = railTopY + wheelRadius; // 0.74
  const bogieSpacingHalf = 3.65;
  const gaugeHalf = 0.50;

  // --- Matériaux PBR distincts par nature physique ---
  const matSteelDark = new THREE.MeshStandardMaterial({
    color: 0x1b2023,
    roughness: 0.56,
    metalness: 0.76,
  });
  const matBogieCast = new THREE.MeshStandardMaterial({
    color: 0x262a2e,
    roughness: 0.72,
    metalness: 0.62,
  });
  const matWheelRim = new THREE.MeshStandardMaterial({
    color: 0xc2bcb4,
    roughness: 0.34,
    metalness: 0.86,
  });
  const matWheelHub = new THREE.MeshStandardMaterial({
    color: 0x2a3135,
    roughness: 0.55,
    metalness: 0.74,
  });
  const matCatwalk = new THREE.MeshStandardMaterial({
    color: 0x3b4448,
    bumpMap: textures.catwalkBump,
    bumpScale: 0.025,
    roughness: 0.48,
    metalness: 0.82,
  });
  const matBodyPetrol = new THREE.MeshStandardMaterial({
    map: textures.hullMap,
    bumpMap: textures.hullBump,
    bumpScale: 0.018,
    roughnessMap: textures.hullRoughness,
    roughness: 0.85,
    metalness: 0.32,
  });
  const matRoofPatina = new THREE.MeshStandardMaterial({
    color: 0x203f48,
    roughness: 0.62,
    metalness: 0.38,
  });
  const matTurquoiseStripe = new THREE.MeshStandardMaterial({
    color: 0x198aa1,
    roughness: 0.36,
    metalness: 0.24,
  });
  const matCitronSignal = new THREE.MeshStandardMaterial({
    color: 0xdad916,
    roughness: 0.34,
    metalness: 0.20,
  });
  const matBufferRed = new THREE.MeshStandardMaterial({
    color: 0x862b25,
    roughness: 0.52,
    metalness: 0.30,
  });
  const matChrome = new THREE.MeshStandardMaterial({
    color: 0xcbd4d9,
    roughness: 0.16,
    metalness: 0.96,
  });
  const matBrass = new THREE.MeshStandardMaterial({
    color: 0xcfa358,
    roughness: 0.26,
    metalness: 0.88,
  });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0x457985,
    roughness: 0.06,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 0.9,
  });
  const matRubber = new THREE.MeshStandardMaterial({
    color: 0x111315,
    roughness: 0.94,
    metalness: 0.04,
  });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d4,
    emissive: 0xffdf96,
    emissiveIntensity: 2.5,
    roughness: 0.12,
    metalness: 0.1,
  });
  const matTailRed = new THREE.MeshStandardMaterial({
    color: 0x992020,
    emissive: 0xd92b2b,
    emissiveIntensity: 0.95,
    roughness: 0.22,
  });
  const matCabPlate = new THREE.MeshStandardMaterial({
    map: textures.cabPlateMap,
    roughness: 0.36,
    metalness: 0.45,
  });
  const matNumberBoard = new THREE.MeshStandardMaterial({
    map: textures.numberBoardMap,
    emissive: 0xffebb8,
    emissiveMap: textures.numberBoardMap,
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const matCabConsoleGlow = new THREE.MeshStandardMaterial({
    color: 0x2e2923,
    emissive: 0xdca54a,
    emissiveIntensity: 0.48,
    roughness: 0.65,
  });

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [
    matSteelDark,
    matBogieCast,
    matWheelRim,
    matWheelHub,
    matCatwalk,
    matBodyPetrol,
    matRoofPatina,
    matTurquoiseStripe,
    matCitronSignal,
    matBufferRed,
    matChrome,
    matBrass,
    matGlass,
    matRubber,
    headlightMat,
    matTailRed,
    matCabPlate,
    matNumberBoard,
    matCabConsoleGlow,
  ];
  const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const setShadow = (obj: THREE.Object3D) => {
    if (castShadows) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  };

  // --- Roue ferroviaire réaliste (table conique, boudin, voile creusé, moyeu) ---
  const wheelProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.065, -0.072),
    new THREE.Vector2(0.065, 0.074),
    new THREE.Vector2(0.165, 0.074),
    new THREE.Vector2(0.19, 0.044),
    new THREE.Vector2(0.355, 0.044),
    new THREE.Vector2(0.38, 0.068),
    new THREE.Vector2(wheelRadius - 0.008, 0.068), // Bord externe bandage
    new THREE.Vector2(wheelRadius + 0.008, -0.046), // Table de roulement conique (r ≈ 0.44 sur rail)
    new THREE.Vector2(wheelRadius + 0.046, -0.056), // Sommet boudin intérieur
    new THREE.Vector2(wheelRadius + 0.046, -0.074),
    new THREE.Vector2(0.37, -0.074),
    new THREE.Vector2(0.345, -0.048),
    new THREE.Vector2(0.18, -0.048),
    new THREE.Vector2(0.155, -0.072),
  ];
  const wheelGeo = regGeo(new THREE.LatheGeometry(wheelProfile, isMobile ? 22 : 32));
  wheelGeo.rotateZ(Math.PI / 2);

  const hubCapGeo = regGeo(new THREE.CylinderGeometry(0.13, 0.145, 0.05, 12));
  hubCapGeo.rotateZ(Math.PI / 2);

  const axleShaftGeo = regGeo(new THREE.CylinderGeometry(0.078, 0.078, 1.38, 16));
  axleShaftGeo.rotateZ(Math.PI / 2);

  // --- Longerons de bogie moulés à col de cygne (ExtrudeGeometry) ---
  const bogieFrameShape = new THREE.Shape();
  bogieFrameShape.moveTo(-1.46, -0.04);
  bogieFrameShape.lineTo(-1.46, 0.18);
  bogieFrameShape.lineTo(-0.85, 0.24);
  bogieFrameShape.lineTo(-0.52, 0.14);
  bogieFrameShape.lineTo(-0.34, -0.10);
  bogieFrameShape.lineTo(0.34, -0.10);
  bogieFrameShape.lineTo(0.52, 0.14);
  bogieFrameShape.lineTo(0.85, 0.24);
  bogieFrameShape.lineTo(1.46, 0.18);
  bogieFrameShape.lineTo(1.46, -0.04);
  bogieFrameShape.lineTo(1.30, -0.12);
  bogieFrameShape.lineTo(0.88, -0.12);
  bogieFrameShape.lineTo(0.55, -0.16);
  bogieFrameShape.lineTo(-0.55, -0.16);
  bogieFrameShape.lineTo(-0.88, -0.12);
  bogieFrameShape.lineTo(-1.30, -0.12);
  bogieFrameShape.closePath();

  const bogieFrameGeo = regGeo(
    new THREE.ExtrudeGeometry(bogieFrameShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 2,
    })
  );
  bogieFrameGeo.rotateY(Math.PI / 2);
  bogieFrameGeo.translate(-0.07, 0.06, 0);

  const springGeo = regGeo(new THREE.TorusGeometry(0.068, 0.021, 8, 16));
  springGeo.rotateX(Math.PI / 2);

  const wheels: THREE.Object3D[] = [];

  function createBogie(isLead: boolean): THREE.Group {
    const bogie = new THREE.Group();
    bogie.position.y = axleY;

    const wheelBaseHalf = 1.12;
    [-wheelBaseHalf, wheelBaseHalf].forEach((zPos, axleIdx) => {
      const wheelSet = new THREE.Group();
      wheelSet.position.z = zPos;

      const axle = new THREE.Mesh(axleShaftGeo, matSteelDark);
      setShadow(axle);
      wheelSet.add(axle);

      const rightWheel = new THREE.Mesh(wheelGeo, matWheelRim);
      rightWheel.position.x = gaugeHalf + 0.015;
      rightWheel.rotation.y = Math.PI;
      setShadow(rightWheel);
      wheelSet.add(rightWheel);

      const leftWheel = new THREE.Mesh(wheelGeo, matWheelRim);
      leftWheel.position.x = -(gaugeHalf + 0.015);
      setShadow(leftWheel);
      wheelSet.add(leftWheel);

      // Moyeux peints & flasques boulonnées
      [-1, 1].forEach((side) => {
        const hub = new THREE.Mesh(hubCapGeo, matWheelHub);
        hub.position.x = side * (gaugeHalf + 0.065);
        wheelSet.add(hub);
      });

      wheels.push(wheelSet);
      bogie.add(wheelSet);

      // Boîtes d'essieux à rouleaux + ressorts primaires + sabots de frein
      [-1, 1].forEach((side) => {
        const axleBox = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.18, 0.23, 0.27)),
          matBogieCast
        );
        axleBox.position.set(side * 0.76, 0.0, zPos);
        setShadow(axleBox);
        bogie.add(axleBox);

        const bearingCap = new THREE.Mesh(
          regGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 12)),
          matSteelDark
        );
        bearingCap.rotation.z = Math.PI / 2;
        bearingCap.position.set(side * 0.87, 0.0, zPos);
        bogie.add(bearingCap);

        // Sabot de frein arqué épousant le bandage
        const shoe = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.11, 0.24, 0.085)),
          matBufferRed
        );
        shoe.position.set(side * (gaugeHalf + 0.015), -0.02, zPos - Math.sign(zPos) * 0.48);
        shoe.rotation.x = Math.sign(zPos) * 0.16;
        bogie.add(shoe);

        // Conduite de sable sur essieu extrême
        if ((isLead && axleIdx === 1) || (!isLead && axleIdx === 0)) {
          const sandPipe = new THREE.Mesh(
            regGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.44, 6)),
            matSteelDark
          );
          sandPipe.position.set(side * gaugeHalf, -0.22, zPos + Math.sign(zPos) * 0.46);
          sandPipe.rotation.x = -Math.sign(zPos) * 0.25;
          bogie.add(sandPipe);
        }
      });
    });

    // Flancs de bogie sculptés, suspension secondaire hélicoïdale & amortisseurs hydrauliques
    [-1, 1].forEach((side) => {
      const sideFrame = new THREE.Mesh(bogieFrameGeo, matBogieCast);
      sideFrame.position.x = side * 0.76;
      setShadow(sideFrame);
      bogie.add(sideFrame);

      // 2 nids de ressorts centraux
      [-0.17, 0.17].forEach((sz) => {
        for (let tier = 0; tier < 4; tier++) {
          const coil = new THREE.Mesh(springGeo, matSteelDark);
          coil.position.set(side * 0.76, -0.06 + tier * 0.048, sz);
          bogie.add(coil);
        }
      });

      // Amortisseur hydraulique vertical (corps sombre + tige chromée)
      const damperBody = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.24, 10)),
        matTurquoiseStripe
      );
      damperBody.position.set(side * 0.87, 0.14, 0);
      bogie.add(damperBody);

      const damperRod = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.20, 8)),
        matChrome
      );
      damperRod.position.set(side * 0.87, -0.02, 0);
      bogie.add(damperRod);

      // Cylindre de frein latéral de bogie
      const brakeCyl = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.095, 0.095, 0.34, 12)),
        matSteelDark
      );
      brakeCyl.rotation.x = Math.PI / 2;
      brakeCyl.position.set(side * 0.76, 0.26, 0.56);
      bogie.add(brakeCyl);
    });

    // Traverse danseuse & couronne de pivot
    const bolster = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(1.66, 0.24, 0.66)),
      matSteelDark
    );
    bolster.position.set(0, 0.26, 0);
    setShadow(bolster);
    bogie.add(bolster);

    const pivotRing = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.32, 0.34, 0.16, 16)),
      matBogieCast
    );
    pivotRing.position.set(0, 0.42, 0);
    bogie.add(pivotRing);

    return bogie;
  }

  const frontBogie = createBogie(true);
  frontBogie.position.z = bogieSpacingHalf;
  root.add(frontBogie);

  const rearBogie = createBogie(false);
  rearBogie.position.z = -bogieSpacingHalf;
  root.add(rearBogie);

  // --- Châssis principal, tablier antidérapant & équipements sous caisse ---
  const chassisGroup = new THREE.Group();
  const deckY = 1.40;

  // Poutre châssis principale (13.6 m de long)
  const mainFrame = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(2.44, 0.25, 13.6)),
    matSteelDark
  );
  mainFrame.position.set(0, deckY - 0.14, 0);
  setShadow(mainFrame);
  chassisGroup.add(mainFrame);

  // Tablier supérieur texturé antidérapant (tôle larmée)
  const catwalkDeck = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(2.50, 0.045, 13.56)),
    matCatwalk
  );
  catwalkDeck.position.set(0, deckY - 0.01, 0);
  setShadow(catwalkDeck);
  chassisGroup.add(catwalkDeck);

  // Liseré sécurité citron continu sur longeron extérieur
  [-1.255, 1.255].forEach((lx) => {
    const sillStripe = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.03, 0.075, 13.54)),
      matCitronSignal
    );
    sillStripe.position.set(lx, deckY - 0.055, 0);
    chassisGroup.add(sillStripe);
  });

  // Traverses de tête, chasse-pierres nervurés, attelage métrique, flexibles & marchepieds encastrés
  [6.82, -6.82].forEach((zEnd, idx) => {
    const dir = idx === 0 ? 1 : -1;

    const bufferBeam = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(2.52, 0.38, 0.20)),
      matBufferRed
    );
    bufferBeam.position.set(0, deckY - 0.19, zEnd);
    setShadow(bufferBeam);
    chassisGroup.add(bufferBeam);

    // Chasse-pierres trapézoïdal en V incliné (plus réaliste qu'une plaque rectangulaire)
    const plowLeft = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(1.06, 0.34, 0.08)),
      matSteelDark
    );
    plowLeft.position.set(-0.46, deckY - 0.54, zEnd - dir * 0.12);
    plowLeft.rotation.set(dir * 0.24, 0.24, 0);
    setShadow(plowLeft);
    chassisGroup.add(plowLeft);

    const plowRight = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(1.06, 0.34, 0.08)),
      matSteelDark
    );
    plowRight.position.set(0.46, deckY - 0.54, zEnd - dir * 0.12);
    plowRight.rotation.set(dir * 0.24, -0.24, 0);
    setShadow(plowRight);
    chassisGroup.add(plowRight);

    // Attelage métrique central + tampon + manille
    const couplerMount = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.36, 0.26, 0.16)),
      matSteelDark
    );
    couplerMount.position.set(0, deckY - 0.21, zEnd + dir * 0.16);
    chassisGroup.add(couplerMount);

    const couplerBar = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.15, 0.13, 0.44)),
      matBogieCast
    );
    couplerBar.position.set(0, deckY - 0.21, zEnd + dir * 0.36);
    chassisGroup.add(couplerBar);

    const couplerHead = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 14)),
      matSteelDark
    );
    couplerHead.position.set(0, deckY - 0.21, zEnd + dir * 0.58);
    chassisGroup.add(couplerHead);

    // 4 flexibles pneumatiques (rouge & noir) suspendus
    [-0.44, -0.28, 0.28, 0.44].forEach((hx, hIdx) => {
      const hoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(hx, deckY - 0.20, zEnd + dir * 0.09),
        new THREE.Vector3(hx * 0.88, deckY - 0.48, zEnd + dir * 0.25),
        new THREE.Vector3(hx * 0.68, deckY - 0.66, zEnd + dir * 0.11),
      ]);
      const hose = new THREE.Mesh(
        regGeo(new THREE.TubeGeometry(hoseCurve, 10, 0.022, 8, false)),
        hIdx % 2 === 0 ? matRubber : matBufferRed
      );
      chassisGroup.add(hose);
    });

    // Marchepieds d'accès aux 4 angles avec montants et poignées citron
    [-1.10, 1.10].forEach((sx) => {
      [-0.20, 0.20].forEach((szOff) => {
        const sideRail = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.035, 0.68, 0.04)),
          matSteelDark
        );
        sideRail.position.set(sx + Math.sign(sx) * 0.14, deckY - 0.38, zEnd - dir * 0.34 + szOff);
        chassisGroup.add(sideRail);
      });
      for (let step = 0; step < 3; step++) {
        const tread = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.32, 0.028, 0.44)),
          matCatwalk
        );
        tread.position.set(sx, deckY - 0.24 - step * 0.22, zEnd - dir * 0.34);
        chassisGroup.add(tread);
      }
    });

    // Feux de signalisation bas (blanc avant / rouge arrière)
    [-0.78, 0.78].forEach((lx) => {
      const housing = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.11, 0.12, 0.12, 14)),
        matChrome
      );
      housing.rotation.x = Math.PI / 2;
      housing.position.set(lx, deckY + 0.14, zEnd - dir * 0.02);
      chassisGroup.add(housing);

      const lens = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.088, 0.088, 0.04, 14)),
        idx === 0 ? headlightMat : matTailRed
      );
      lens.rotation.x = Math.PI / 2;
      lens.position.set(lx, deckY + 0.14, zEnd + dir * 0.05);
      chassisGroup.add(lens);
    });
  });

  // Réservoir carburant central chanfreiné + sangles de fixation + jauge + réservoirs d'air
  const fuelTank = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.56, 0.62, 2.86)),
    matSteelDark
  );
  fuelTank.position.set(0, deckY - 0.56, -0.05);
  setShadow(fuelTank);
  chassisGroup.add(fuelTank);

  [-0.95, 0, 0.85].forEach((strapZ) => {
    const strap = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(1.62, 0.65, 0.07)),
      matBogieCast
    );
    strap.position.set(0, deckY - 0.56, strapZ);
    chassisGroup.add(strap);
  });

  const airTankGeo = regGeo(new THREE.CylinderGeometry(0.20, 0.20, 2.1, 16));
  airTankGeo.rotateX(Math.PI / 2);
  [-0.96, 0.96].forEach((ax) => {
    const airTank = new THREE.Mesh(airTankGeo, matBogieCast);
    airTank.position.set(ax, deckY - 0.44, -0.05);
    setShadow(airTank);
    chassisGroup.add(airTank);

    const endCap = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.20, 14, 10)),
      matBogieCast
    );
    endCap.position.set(ax, deckY - 0.44, 1.0);
    chassisGroup.add(endCap);
  });

  // --- Superstructure sculptée : profilés courbes Alsthom + persiennes 3D + ventilateurs ---
  function createCurvedHoodGeo(width: number, height: number, length: number, shoulderRadius: number): THREE.BufferGeometry {
    const hw = width / 2;
    const r = Math.min(shoulderRadius, hw * 0.45, height * 0.35);
    const shape = new THREE.Shape();
    shape.moveTo(-hw, 0);
    shape.lineTo(hw, 0);
    shape.lineTo(hw, height - r);
    shape.quadraticCurveTo(hw, height, hw - r, height);
    shape.lineTo(-(hw - r), height);
    shape.quadraticCurveTo(-hw, height, -hw, height - r);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: length,
      curveSegments: 8,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    geo.translate(0, 0, -length / 2);
    return regGeo(geo);
  }

  // 1. Capot court avant (+Z : z = 3.95..6.20)
  const shortHoodZ = 5.08;
  const shortHood = new THREE.Mesh(createCurvedHoodGeo(1.66, 1.46, 2.24, 0.28), matBodyPetrol);
  shortHood.position.set(0, deckY, shortHoodZ);
  setShadow(shortHood);
  chassisGroup.add(shortHood);

  const shortTurquoiseBand = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.70, 0.26, 2.28)),
    matTurquoiseStripe
  );
  shortTurquoiseBand.position.set(0, deckY + 0.52, shortHoodZ);
  chassisGroup.add(shortTurquoiseBand);

  const shortCitronTrim = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.71, 0.045, 2.28)),
    matCitronSignal
  );
  shortCitronTrim.position.set(0, deckY + 0.68, shortHoodZ);
  chassisGroup.add(shortCitronTrim);

  // Boîte lumineuse matricule avant « BB 1104 » + projecteur central double optique sur le nez
  const frontBoard = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(0.68, 0.24, 0.08)),
    matNumberBoard
  );
  frontBoard.position.set(0, deckY + 0.88, 6.24);
  chassisGroup.add(frontBoard);

  const noseHeadlightFrame = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(0.48, 0.28, 0.14)),
    matSteelDark
  );
  noseHeadlightFrame.position.set(0, deckY + 1.18, 6.22);
  chassisGroup.add(noseHeadlightFrame);

  [-0.11, 0.11].forEach((hx) => {
    const bezel = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.085, 0.095, 0.08, 16)),
      matChrome
    );
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(hx, deckY + 1.18, 6.29);
    chassisGroup.add(bezel);

    const bulb = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.068, 0.068, 0.04, 16)),
      headlightMat
    );
    bulb.rotation.x = Math.PI / 2;
    bulb.position.set(hx, deckY + 1.18, 6.32);
    chassisGroup.add(bulb);
  });

  // 2. Cabine de conduite surélevée avec intérieur éclairé & vitrages transparents (z = 1.35..3.95)
  const cabZ = 2.62;
  const cabLen = 2.66;
  const cabW = 2.38;
  const cabH = 2.42;

  // Partie inférieure pleine de cabine (jusqu'à la ligne de ceinture des vitres y = deckY + 1.36)
  const cabLower = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(cabW, 1.38, cabLen)),
    matBodyPetrol
  );
  cabLower.position.set(0, deckY + 0.69, cabZ);
  setShadow(cabLower);
  chassisGroup.add(cabLower);

  const cabTurquoiseBelt = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(cabW + 0.04, 0.26, cabLen + 0.03)),
    matTurquoiseStripe
  );
  cabTurquoiseBelt.position.set(0, deckY + 0.56, cabZ);
  chassisGroup.add(cabTurquoiseBelt);

  const cabCitronBelt = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(cabW + 0.05, 0.045, cabLen + 0.04)),
    matCitronSignal
  );
  cabCitronBelt.position.set(0, deckY + 0.72, cabZ);
  chassisGroup.add(cabCitronBelt);

  // Toiture galbée de cabine avec gouttières latérales
  const cabRoof = new THREE.Mesh(
    createCurvedHoodGeo(cabW + 0.08, 0.34, cabLen + 0.16, 0.30),
    matRoofPatina
  );
  cabRoof.position.set(0, deckY + cabH - 0.32, cabZ);
  setShadow(cabRoof);
  chassisGroup.add(cabRoof);

  // Montants structurels de cabine (4 angles + meneaux centraux) autour des vitrages réels
  const pillarH = 0.78;
  const pillarY = deckY + 1.36 + pillarH / 2;
  [
    [-cabW / 2 + 0.08, cabZ + cabLen / 2 - 0.08],
    [cabW / 2 - 0.08, cabZ + cabLen / 2 - 0.08],
    [-cabW / 2 + 0.08, cabZ - cabLen / 2 + 0.08],
    [cabW / 2 - 0.08, cabZ - cabLen / 2 + 0.08],
  ].forEach(([px, pz]) => {
    const cornerPost = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.18, pillarH, 0.18)),
      matBodyPetrol
    );
    cornerPost.position.set(px, pillarY, pz);
    setShadow(cornerPost);
    chassisGroup.add(cornerPost);
  });

  // Meneaux centraux avant & arrière + meneaux latéraux de fenêtres
  [cabZ + cabLen / 2 - 0.05, cabZ - cabLen / 2 + 0.05].forEach((mz) => {
    const centerMullion = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.14, pillarH, 0.10)),
      matBodyPetrol
    );
    centerMullion.position.set(0, pillarY, mz);
    chassisGroup.add(centerMullion);
  });

  [-1, 1].forEach((side) => {
    const sideMullion = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.10, pillarH, 0.18)),
      matBodyPetrol
    );
    sideMullion.position.set(side * (cabW / 2 - 0.05), pillarY, cabZ);
    chassisGroup.add(sideMullion);

    // Vitres latérales transparentes + joints caoutchouc + rétroviseur laiton/acier
    [-0.56, 0.56].forEach((wz) => {
      const sidePane = new THREE.Mesh(
        regGeo(new THREE.PlaneGeometry(0.86, 0.62)),
        matGlass
      );
      sidePane.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      sidePane.position.set(side * (cabW / 2 - 0.02), pillarY, cabZ + wz);
      chassisGroup.add(sidePane);

      // Cadre caoutchouc fin autour du vitrage latéral
      const gasketTop = new THREE.Mesh(
        regGeo(new THREE.BoxGeometry(0.06, 0.04, 0.90)),
        matRubber
      );
      gasketTop.position.set(side * (cabW / 2 - 0.01), pillarY + 0.32, cabZ + wz);
      chassisGroup.add(gasketTop);
    });

    // Rétroviseur de cabine + bras tubulaire
    const mirrorArm = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 6)),
      matSteelDark
    );
    mirrorArm.rotation.z = Math.PI / 2;
    mirrorArm.position.set(side * (cabW / 2 + 0.10), pillarY + 0.12, cabZ + 1.05);
    chassisGroup.add(mirrorArm);

    const mirrorHead = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.06, 0.24, 0.12)),
      matSteelDark
    );
    mirrorHead.position.set(side * (cabW / 2 + 0.22), pillarY + 0.06, cabZ + 1.05);
    chassisGroup.add(mirrorHead);

    // Plaque constructeur émaillée sur flanc de cabine
    const plate = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.04, 0.44, 1.42)),
      matCabPlate
    );
    plate.position.set(side * (cabW / 2 + 0.02), deckY + 1.02, cabZ);
    chassisGroup.add(plate);

    // Porte de cabine en relief + poignée chromée
    const cabDoor = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.04, 1.24, 0.72)),
      matBodyPetrol
    );
    cabDoor.position.set(side * (cabW / 2 + 0.01), deckY + 0.74, cabZ - 0.85);
    chassisGroup.add(cabDoor);

    const doorHandle = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.06, 0.12, 0.04)),
      matChrome
    );
    doorHandle.position.set(side * (cabW / 2 + 0.035), deckY + 0.92, cabZ - 0.58);
    chassisGroup.add(doorHandle);
  });

  // Pare-brises avant & arrière transparents + essuie-glaces + visières pare-soleil
  [-0.56, 0.56].forEach((wx) => {
    // Avant
    const frontPane = new THREE.Mesh(regGeo(new THREE.PlaneGeometry(0.88, 0.64)), matGlass);
    frontPane.position.set(wx, pillarY, cabZ + cabLen / 2 - 0.02);
    chassisGroup.add(frontPane);

    const wiper = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.025, 0.42, 0.025)),
      matRubber
    );
    wiper.position.set(wx - 0.08, pillarY - 0.08, cabZ + cabLen / 2 + 0.01);
    wiper.rotation.z = -0.35;
    chassisGroup.add(wiper);

    // Arrière
    const rearPane = new THREE.Mesh(regGeo(new THREE.PlaneGeometry(0.84, 0.60)), matGlass);
    rearPane.rotation.y = Math.PI;
    rearPane.position.set(wx, pillarY, cabZ - cabLen / 2 + 0.02);
    chassisGroup.add(rearPane);
  });

  [cabZ + cabLen / 2 + 0.14, cabZ - cabLen / 2 - 0.14].forEach((vz, idx) => {
    const visor = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(2.34, 0.055, 0.30)),
      matSteelDark
    );
    visor.position.set(0, deckY + 2.14, vz);
    visor.rotation.x = idx === 0 ? 0.18 : -0.18;
    chassisGroup.add(visor);
  });

  // Intérieur de cabine visible à travers les vitres + éclairage ambré doux du pupitre
  const driverConsole = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.55, 0.72, 0.55)),
    matCabConsoleGlow
  );
  driverConsole.position.set(0, deckY + 1.24, cabZ + 0.85);
  chassisGroup.add(driverConsole);

  const driverSeat = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(0.48, 0.85, 0.48)),
    matRubber
  );
  driverSeat.position.set(0.54, deckY + 1.42, cabZ + 0.15);
  chassisGroup.add(driverSeat);

  if (!isMobile) {
    const cabLamp = new THREE.PointLight(0xffcb77, 2.2, 4.5, 1.5);
    cabLamp.position.set(0, deckY + 1.96, cabZ + 0.35);
    chassisGroup.add(cabLamp);
  }

  // Trompes avertisseur en laiton + antenne sur toit cabine
  [-0.22, 0.22].forEach((hx, i) => {
    const horn = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.09, 0.028, i === 0 ? 0.42 : 0.32, 14)),
      matBrass
    );
    horn.rotation.x = Math.PI / 2;
    horn.position.set(hx, deckY + cabH + 0.10, cabZ + 0.62);
    chassisGroup.add(horn);
  });
  const antenna = new THREE.Mesh(
    regGeo(new THREE.CylinderGeometry(0.012, 0.02, 0.52, 6)),
    matChrome
  );
  antenna.position.set(-0.62, deckY + cabH + 0.26, cabZ - 0.55);
  chassisGroup.add(antenna);

  // 3. Long capot moteur arrière (-Z : z = -6.15..+1.30)
  const longHoodLen = 7.42;
  const longHoodZ = -2.42;
  const longHood = new THREE.Mesh(
    createCurvedHoodGeo(1.66, 1.98, longHoodLen, 0.32),
    matBodyPetrol
  );
  longHood.position.set(0, deckY, longHoodZ);
  setShadow(longHood);
  chassisGroup.add(longHood);

  const longTurquoiseBand = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.69, 0.24, longHoodLen + 0.04)),
    matTurquoiseStripe
  );
  longTurquoiseBand.position.set(0, deckY + 0.44, longHoodZ);
  chassisGroup.add(longTurquoiseBand);

  const longCitronLine = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.70, 0.042, longHoodLen + 0.05)),
    matCitronSignal
  );
  longCitronLine.position.set(0, deckY + 0.60, longHoodZ);
  chassisGroup.add(longCitronLine);

  // 6 paires de portes de maintenance encadrées (au-dessus du bandeau, sans chevauchement), charnières, loquets & persiennes 3D
  [-1, 1].forEach((side) => {
    for (let d = 0; d < 6; d++) {
      const doorZ = 0.55 - d * 1.18;

      const doorPanel = new THREE.Mesh(
        regGeo(new THREE.BoxGeometry(0.04, 1.04, 0.94)),
        matBodyPetrol
      );
      doorPanel.position.set(side * 0.84, deckY + 1.24, doorZ);
      chassisGroup.add(doorPanel);

      // 2 charnières cylindriques + 1 loquet chromé par porte
      [-0.32, 0.32].forEach((hy) => {
        const hinge = new THREE.Mesh(
          regGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.075, 6)),
          matSteelDark
        );
        hinge.position.set(side * 0.862, deckY + 1.24 + hy, doorZ + 0.43);
        chassisGroup.add(hinge);
      });

      const latch = new THREE.Mesh(
        regGeo(new THREE.BoxGeometry(0.025, 0.11, 0.035)),
        matChrome
      );
      latch.position.set(side * 0.868, deckY + 1.14, doorZ - 0.38);
      chassisGroup.add(latch);

      // Persiennes 3D inclinées (4 lamelles métalliques)
      for (let l = 0; l < 4; l++) {
        const louverBlade = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.055, 0.024, 0.66)),
          matSteelDark
        );
        louverBlade.position.set(side * 0.858, deckY + 1.48 + l * 0.064, doorZ);
        louverBlade.rotation.z = side * 0.34;
        chassisGroup.add(louverBlade);
      }
    }
  });

  // Cheminée d'échappement, caisson de freinage rhéostatique & 2 ventilateurs rotatifs à pales
  const exhaustBase = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(0.74, 0.16, 1.02)),
    matRoofPatina
  );
  exhaustBase.position.set(0, deckY + 2.02, 0.15);
  chassisGroup.add(exhaustBase);

  const exhaustPipe = new THREE.Mesh(
    regGeo(new THREE.CylinderGeometry(0.17, 0.21, 0.30, 16)),
    matSteelDark
  );
  exhaustPipe.position.set(0, deckY + 2.18, 0.15);
  setShadow(exhaustPipe);
  chassisGroup.add(exhaustPipe);

  const coolingFans: THREE.Object3D[] = [];
  [-2.65, -4.55].forEach((fz) => {
    const shroud = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.58, 0.66, 0.22, 24, 1, true)),
      matSteelDark
    );
    shroud.position.set(0, deckY + 2.06, fz);
    setShadow(shroud);
    chassisGroup.add(shroud);

    const shroudLip = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(0.58, 0.035, 8, 24)),
      matRoofPatina
    );
    shroudLip.rotation.x = Math.PI / 2;
    shroudLip.position.set(0, deckY + 2.17, fz);
    chassisGroup.add(shroudLip);

    // Puit sombre sous ventilateur + rotor à 4 pales inclinées
    const fanWell = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.55, 0.55, 0.04, 20)),
      matRubber
    );
    fanWell.position.set(0, deckY + 1.98, fz);
    chassisGroup.add(fanWell);

    const fanRotor = new THREE.Group();
    fanRotor.position.set(0, deckY + 2.08, fz);
    const fanHub = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12)),
      matChrome
    );
    fanRotor.add(fanHub);

    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(
        regGeo(new THREE.BoxGeometry(0.46, 0.02, 0.14)),
        matChrome
      );
      const ang = (b * Math.PI) / 2;
      blade.position.set(Math.cos(ang) * 0.28, 0, Math.sin(ang) * 0.28);
      blade.rotation.y = -ang;
      blade.rotation.x = 0.28;
      fanRotor.add(blade);
    }
    coolingFans.push(fanRotor);
    chassisGroup.add(fanRotor);
  });

  // --- Rambardes tubulaires périmétriques avec extrémités haute visibilité ---
  const railPostGeo = regGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.96, 8));
  const railTopY_hand = deckY + 0.94;
  const railMidY_hand = deckY + 0.50;

  [-1.15, 1.15].forEach((rx) => {
    const zPosts = [6.48, 5.45, 4.42, 0.95, -0.28, -1.52, -2.75, -3.98, -5.22, -6.48];
    zPosts.forEach((pz, idx) => {
      const isCorner = idx === 0 || idx === zPosts.length - 1;
      const post = new THREE.Mesh(railPostGeo, isCorner ? matCitronSignal : matSteelDark);
      post.position.set(rx, deckY + 0.48, pz);
      setShadow(post);
      chassisGroup.add(post);
    });

    [railTopY_hand, railMidY_hand].forEach((ry) => {
      const rearRun = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.02, 0.02, 7.50, 8)),
        matSteelDark
      );
      rearRun.rotation.x = Math.PI / 2;
      rearRun.position.set(rx, ry, -2.76);
      chassisGroup.add(rearRun);

      const frontRun = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.02, 0.02, 2.24, 8)),
        matSteelDark
      );
      frontRun.rotation.x = Math.PI / 2;
      frontRun.position.set(rx, ry, 5.42);
      chassisGroup.add(frontRun);
    });
  });

  [6.54, -6.54].forEach((ez) => {
    [railTopY_hand, railMidY_hand].forEach((ry) => {
      const bar = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.022, 0.022, 2.32, 8)),
        matCitronSignal
      );
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, ry, ez);
      chassisGroup.add(bar);
    });
  });

  // --- Projecteur directionnel + cône lumineux ---
  const headlightBeam = new THREE.SpotLight(0xffe7b3, 24, 34, Math.PI / 6.5, 0.65, 1.3);
  headlightBeam.position.set(0, deckY + 1.18, 6.45);
  const targetObj = new THREE.Object3D();
  targetObj.position.set(0, 0.35, 22);
  chassisGroup.add(targetObj);
  headlightBeam.target = targetObj;
  chassisGroup.add(headlightBeam);

  const coneGeo = regGeo(new THREE.ConeGeometry(2.3, 11.5, 20, 1, true));
  coneGeo.translate(0, -5.75, 0);
  coneGeo.rotateX(-Math.PI / 2);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffebb8,
    transparent: true,
    opacity: 0.055,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  materials.push(coneMat);
  const headlightCone = new THREE.Mesh(coneGeo, coneMat);
  headlightCone.position.set(0, deckY + 1.18, 6.36);
  chassisGroup.add(headlightCone);

  root.add(chassisGroup);

  return {
    root,
    frontBogie,
    rearBogie,
    wheels,
    coolingFans,
    headlightBeam,
    headlightCone,
    headlightMat,
    wheelRadius,
    bogieSpacingHalf,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
