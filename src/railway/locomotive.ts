import * as THREE from 'three';
import type { ProceduralTextureSet } from './textures';

export interface LocomotiveAssembly {
  root: THREE.Group;
  frontBogie: THREE.Group;
  rearBogie: THREE.Group;
  wheels: THREE.Object3D[];
  headlightBeam: THREE.SpotLight;
  headlightCone: THREE.Mesh;
  wheelRadius: number;
  bogieSpacingHalf: number;
  dispose: () => void;
}

/**
 * Construit une locomotive diesel-électrique inspirée des séries Alsthom
 * à voie métrique (BB 1100 / AD12B) exploitées sur le corridor Dakar–Niger via Thiès.
 * Axes locaux : +Z = sens de marche avant (long capot avant ou cabine selon sens, ici nez court +Z et long capot -Z), +Y = haut.
 */
export function buildAlsthomLocomotive(
  textures: ProceduralTextureSet,
  castShadows: boolean
): LocomotiveAssembly {
  const root = new THREE.Group();
  root.name = 'AlsthomMetricLocomotive';

  const wheelRadius = 0.44;
  const railTopY = 0.24; // Hauteur du champignon de rail dans le repère de la voie
  const axleY = railTopY + wheelRadius;
  const bogieSpacingHalf = 3.55; // Demi-entraxe entre pivots des deux bogies Bo'Bo'
  const gaugeHalf = 0.5; // Écartement métrique 1.00 m

  // --- Matériaux PBR différenciés ---
  const matSteelDark = new THREE.MeshStandardMaterial({
    color: 0x1b1f22,
    roughness: 0.58,
    metalness: 0.72,
  });
  const matBogieCast = new THREE.MeshStandardMaterial({
    color: 0x222528,
    roughness: 0.72,
    metalness: 0.58,
  });
  const matWheelSteel = new THREE.MeshStandardMaterial({
    color: 0x8f9aa0,
    roughness: 0.26,
    metalness: 0.92,
  });
  const matBodyPetrol = new THREE.MeshStandardMaterial({
    map: textures.hullMap,
    color: 0xffffff,
    roughness: 0.44,
    metalness: 0.36,
  });
  const matTurquoiseStripe = new THREE.MeshStandardMaterial({
    color: 0x198aa1,
    roughness: 0.38,
    metalness: 0.28,
  });
  const matCitronSignal = new THREE.MeshStandardMaterial({
    color: 0xdad916,
    roughness: 0.35,
    metalness: 0.22,
  });
  const matBufferRed = new THREE.MeshStandardMaterial({
    color: 0x7c2924,
    roughness: 0.56,
    metalness: 0.32,
  });
  const matBrushedMetal = new THREE.MeshStandardMaterial({
    color: 0x9aa4a8,
    roughness: 0.32,
    metalness: 0.85,
  });
  const matBrass = new THREE.MeshStandardMaterial({
    color: 0xc89e56,
    roughness: 0.28,
    metalness: 0.88,
  });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0x0d1c22,
    roughness: 0.08,
    metalness: 0.12,
    transmission: 0.42,
    transparent: true,
    opacity: 0.84,
    ior: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const matRubber = new THREE.MeshStandardMaterial({
    color: 0x121314,
    roughness: 0.92,
    metalness: 0.04,
  });
  const matHeadlightGlow = new THREE.MeshStandardMaterial({
    color: 0xfff3d1,
    emissive: 0xffdf99,
    emissiveIntensity: 2.2,
    roughness: 0.15,
    metalness: 0.1,
  });
  const matCabPlate = new THREE.MeshStandardMaterial({
    map: textures.cabPlateMap,
    roughness: 0.38,
    metalness: 0.45,
  });

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [
    matSteelDark,
    matBogieCast,
    matWheelSteel,
    matBodyPetrol,
    matTurquoiseStripe,
    matCitronSignal,
    matBufferRed,
    matBrushedMetal,
    matBrass,
    matGlass,
    matRubber,
    matHeadlightGlow,
    matCabPlate,
  ];
  const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const setShadow = (mesh: THREE.Object3D) => {
    if (castShadows) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  };

  // --- Profil réaliste d'une roue ferroviaire par révolution (LatheGeometry) ---
  const wheelProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.06, -0.075),
    new THREE.Vector2(0.06, 0.075),
    new THREE.Vector2(0.16, 0.075),
    new THREE.Vector2(0.18, 0.052),
    new THREE.Vector2(0.36, 0.052),
    new THREE.Vector2(0.38, 0.072),
    new THREE.Vector2(wheelRadius, 0.068), // Bord extérieur
    new THREE.Vector2(wheelRadius + 0.012, -0.046), // Table conique
    new THREE.Vector2(wheelRadius + 0.048, -0.058), // Boudin intérieur
    new THREE.Vector2(wheelRadius + 0.048, -0.076),
    new THREE.Vector2(0.37, -0.076),
    new THREE.Vector2(0.35, -0.055),
    new THREE.Vector2(0.17, -0.055),
    new THREE.Vector2(0.15, -0.075),
  ];
  const wheelGeo = regGeo(new THREE.LatheGeometry(wheelProfile, 28));
  wheelGeo.rotateZ(Math.PI / 2); // Axe de rotation sur X

  const axleShaftGeo = regGeo(new THREE.CylinderGeometry(0.075, 0.075, 1.32, 16));
  axleShaftGeo.rotateZ(Math.PI / 2);

  const wheels: THREE.Object3D[] = [];

  function createBogie(): THREE.Group {
    const bogie = new THREE.Group();
    bogie.position.y = axleY;

    const wheelBaseHalf = 1.05;
    [-wheelBaseHalf, wheelBaseHalf].forEach((zPos) => {
      const wheelSet = new THREE.Group();
      wheelSet.position.z = zPos;

      const axle = new THREE.Mesh(axleShaftGeo, matSteelDark);
      setShadow(axle);
      wheelSet.add(axle);

      // Roue droite (+X) et roue gauche (-X, boudin vers l'intérieur)
      const rightWheel = new THREE.Mesh(wheelGeo, matWheelSteel);
      rightWheel.position.x = gaugeHalf + 0.035;
      rightWheel.rotation.y = Math.PI; // Boudin côté rail intérieur (-X)
      setShadow(rightWheel);
      wheelSet.add(rightWheel);

      const leftWheel = new THREE.Mesh(wheelGeo, matWheelSteel);
      leftWheel.position.x = -(gaugeHalf + 0.035);
      setShadow(leftWheel);
      wheelSet.add(leftWheel);

      wheels.push(wheelSet);
      bogie.add(wheelSet);

      // Boîtes d'essieux extérieures + sabots de frein
      [-1, 1].forEach((side) => {
        const box = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.17, 0.24, 0.28)),
          matBogieCast
        );
        box.position.set(side * 0.72, 0.02, zPos);
        setShadow(box);
        bogie.add(box);

        // Sabot de frein proche de la table de roulement
        const brakeShoe = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.12, 0.22, 0.09)),
          matBufferRed
        );
        brakeShoe.position.set(side * (gaugeHalf + 0.035), -0.02, zPos - Math.sign(zPos) * 0.43);
        bogie.add(brakeShoe);
      });
    });

    // Longerons de bogie + ressorts hélicoïdaux + traverse danseuse
    const sideFrameGeo = regGeo(new THREE.BoxGeometry(0.16, 0.26, 2.75));
    const bolsterGeo = regGeo(new THREE.BoxGeometry(1.56, 0.22, 0.62));
    const springGeo = regGeo(new THREE.TorusGeometry(0.065, 0.022, 8, 16));
    springGeo.rotateX(Math.PI / 2);

    [-1, 1].forEach((side) => {
      const frame = new THREE.Mesh(sideFrameGeo, matBogieCast);
      frame.position.set(side * 0.72, 0.16, 0);
      setShadow(frame);
      bogie.add(frame);

      // Paires de ressorts centraux (suspension secondaire)
      [-0.14, 0.14].forEach((sz) => {
        for (let tier = 0; tier < 3; tier++) {
          const coil = new THREE.Mesh(springGeo, matSteelDark);
          coil.position.set(side * 0.72, -0.01 + tier * 0.055, sz);
          bogie.add(coil);
        }
      });
    });

    const bolster = new THREE.Mesh(bolsterGeo, matSteelDark);
    bolster.position.set(0, 0.22, 0);
    setShadow(bolster);
    bogie.add(bolster);

    return bogie;
  }

  const frontBogie = createBogie();
  frontBogie.position.z = bogieSpacingHalf;
  root.add(frontBogie);

  const rearBogie = createBogie();
  rearBogie.position.z = -bogieSpacingHalf;
  root.add(rearBogie);

  // --- Châssis principal & équipements sous caisse ---
  const chassisGroup = new THREE.Group();
  const deckY = 1.24; // Hauteur du tablier principal au-dessus du rail

  // Poutre châssis principale (longueur ~13.4 m, largeur 2.48 m)
  const mainFrame = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(2.44, 0.24, 13.4)),
    matSteelDark
  );
  mainFrame.position.set(0, deckY - 0.12, 0);
  setShadow(mainFrame);
  chassisGroup.add(mainFrame);

  // Jupes latérales + liseré jaune sécurité sur bordure de tablier
  const deckStripe = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(2.48, 0.055, 13.38)),
    matCitronSignal
  );
  deckStripe.position.set(0, deckY - 0.02, 0);
  chassisGroup.add(deckStripe);

  // Traverses de tête (rouge ferroviaire) + chasse-pierres + attelage métrique
  [6.72, -6.72].forEach((zEnd, idx) => {
    const dir = idx === 0 ? 1 : -1;
    const bufferBeam = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(2.48, 0.36, 0.18)),
      matBufferRed
    );
    bufferBeam.position.set(0, deckY - 0.16, zEnd);
    setShadow(bufferBeam);
    chassisGroup.add(bufferBeam);

    // Chasse-pierres incliné
    const plow = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(1.76, 0.28, 0.14)),
      matSteelDark
    );
    plow.position.set(0, deckY - 0.56, zEnd - dir * 0.16);
    plow.rotation.x = dir * 0.28;
    setShadow(plow);
    chassisGroup.add(plow);

    // Attelage central métrique + manille
    const couplerShank = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.18, 0.14, 0.44)),
      matSteelDark
    );
    couplerShank.position.set(0, deckY - 0.22, zEnd + dir * 0.22);
    chassisGroup.add(couplerShank);

    const couplerHead = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 12)),
      matBogieCast
    );
    couplerHead.position.set(0, deckY - 0.22, zEnd + dir * 0.44);
    chassisGroup.add(couplerHead);

    // Flexibles de frein pneumatique en caoutchouc
    [-0.36, 0.36].forEach((hx) => {
      const hoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(hx, deckY - 0.18, zEnd + dir * 0.08),
        new THREE.Vector3(hx * 0.85, deckY - 0.46, zEnd + dir * 0.22),
        new THREE.Vector3(hx * 0.65, deckY - 0.62, zEnd + dir * 0.12),
      ]);
      const hose = new THREE.Mesh(
        regGeo(new THREE.TubeGeometry(hoseCurve, 10, 0.025, 8, false)),
        matRubber
      );
      chassisGroup.add(hose);
    });

    // Marchepieds d'angle (4 escaliers ajourés)
    [-1.08, 1.08].forEach((sx) => {
      for (let step = 0; step < 3; step++) {
        const tread = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.32, 0.03, 0.42)),
          matBrushedMetal
        );
        tread.position.set(sx, deckY - 0.26 - step * 0.22, zEnd - dir * 0.32);
        chassisGroup.add(tread);
      }
    });
  });

  // Réservoir à carburant & réservoirs d'air sous châssis (entre les bogies)
  const fuelTank = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.52, 0.56, 2.9)),
    matSteelDark
  );
  fuelTank.position.set(0, deckY - 0.52, -0.2);
  setShadow(fuelTank);
  chassisGroup.add(fuelTank);

  const airTankGeo = regGeo(new THREE.CylinderGeometry(0.19, 0.19, 1.9, 14));
  airTankGeo.rotateX(Math.PI / 2);
  [-0.92, 0.92].forEach((ax) => {
    const airTank = new THREE.Mesh(airTankGeo, matBogieCast);
    airTank.position.set(ax, deckY - 0.44, -0.2);
    setShadow(airTank);
    chassisGroup.add(airTank);
  });

  // --- Superstructure : Capot avant (+Z), Cabine centrale haute, Long capot arrière (-Z) ---
  // Helper pour capot avec chanfrein de toiture
  function createBeveledHood(width: number, height: number, length: number): THREE.BufferGeometry {
    const hw = width / 2;
    const bevel = 0.18;
    const shape = new THREE.Shape();
    shape.moveTo(-hw, 0);
    shape.lineTo(hw, 0);
    shape.lineTo(hw, height - bevel);
    shape.lineTo(hw - bevel, height);
    shape.lineTo(-(hw - bevel), height);
    shape.lineTo(-hw, height - bevel);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: length,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -length / 2);
    return regGeo(geo);
  }

  // 1. Capot court avant (+Z : nez profilé devant la cabine)
  const shortHood = new THREE.Mesh(createBeveledHood(1.66, 1.48, 2.35), matBodyPetrol);
  shortHood.position.set(0, deckY, 5.05);
  setShadow(shortHood);
  chassisGroup.add(shortHood);

  // Bande turquoise & liseré citron sur le capot court
  const shortStripe = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.70, 0.24, 2.38)),
    matTurquoiseStripe
  );
  shortStripe.position.set(0, deckY + 0.48, 5.05);
  chassisGroup.add(shortStripe);

  // 2. Cabine de conduite surélevée (centrée vers z = +2.35)
  const cabZ = 2.35;
  const cabBody = new THREE.Mesh(createBeveledHood(2.36, 2.38, 2.75), matBodyPetrol);
  cabBody.position.set(0, deckY, cabZ);
  setShadow(cabBody);
  chassisGroup.add(cabBody);

  // Ceinture turquoise de cabine
  const cabBand = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(2.40, 0.28, 2.78)),
    matTurquoiseStripe
  );
  cabBand.position.set(0, deckY + 0.56, cabZ);
  chassisGroup.add(cabBand);

  // Visière pare-soleil de toiture de cabine (avant et arrière)
  [cabZ + 1.44, cabZ - 1.44].forEach((vz) => {
    const visor = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(2.32, 0.06, 0.28)),
      matSteelDark
    );
    visor.position.set(0, deckY + 2.24, vz);
    chassisGroup.add(visor);
  });

  // Pare-brises avant (au-dessus du capot court) et arrière + fenêtres latérales
  [-0.56, 0.56].forEach((wx) => {
    const frontGlass = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.84, 0.62, 0.08)),
      matGlass
    );
    frontGlass.position.set(wx, deckY + 1.76, cabZ + 1.38);
    chassisGroup.add(frontGlass);

    const frame = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.92, 0.70, 0.05)),
      matRubber
    );
    frame.position.set(wx, deckY + 1.76, cabZ + 1.36);
    chassisGroup.add(frame);

    const rearGlass = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.72, 0.58, 0.08)),
      matGlass
    );
    rearGlass.position.set(wx * 1.15, deckY + 1.76, cabZ - 1.38);
    chassisGroup.add(rearGlass);
  });

  // Vitres latérales + plaques d'identification Café du Rail sur les flancs de cabine
  [-1, 1].forEach((side) => {
    [-0.45, 0.45].forEach((wz) => {
      const sideGlass = new THREE.Mesh(
        regGeo(new THREE.BoxGeometry(0.08, 0.62, 0.72)),
        matGlass
      );
      sideGlass.position.set(side * 1.18, deckY + 1.66, cabZ + wz);
      chassisGroup.add(sideGlass);
    });

    // Plaque émaillée latérale "LE CAFÉ DU RAIL"
    const plate = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.04, 0.42, 1.36)),
      matCabPlate
    );
    plate.position.set(side * 1.21, deckY + 0.96, cabZ);
    chassisGroup.add(plate);
  });

  // Trompe avertisseur bi-ton en laiton sur le toit de la cabine
  [-0.18, 0.18].forEach((hx, i) => {
    const horn = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.085, 0.03, i === 0 ? 0.36 : 0.28, 12)),
      matBrass
    );
    horn.rotation.x = Math.PI / 2;
    horn.position.set(hx, deckY + 2.48, cabZ + 0.6);
    chassisGroup.add(horn);
  });

  // 3. Long capot moteur arrière (-Z : 7.1 m de long, avec grilles, portes & ventilateurs)
  const longHoodZ = -2.65;
  const longHood = new THREE.Mesh(createBeveledHood(1.66, 1.94, 7.15), matBodyPetrol);
  longHood.position.set(0, deckY, longHoodZ);
  setShadow(longHood);
  chassisGroup.add(longHood);

  const longStripe = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.70, 0.24, 7.16)),
    matTurquoiseStripe
  );
  longStripe.position.set(0, deckY + 0.56, longHoodZ);
  chassisGroup.add(longStripe);

  const longCitronLine = new THREE.Mesh(
    regGeo(new THREE.BoxGeometry(1.71, 0.05, 7.16)),
    matCitronSignal
  );
  longCitronLine.position.set(0, deckY + 0.71, longHoodZ);
  chassisGroup.add(longCitronLine);

  // Portes d'accès moteur & persiennes de ventilation latérales (des deux côtés)
  [-1, 1].forEach((side) => {
    for (let d = 0; d < 6; d++) {
      const doorZ = 0.3 - d * 1.12;
      const door = new THREE.Mesh(
        regGeo(new THREE.BoxGeometry(0.04, 1.22, 0.92)),
        matBodyPetrol
      );
      door.position.set(side * 0.84, deckY + 0.92, doorZ);
      chassisGroup.add(door);

      // Persiennes d'aération sur la partie haute des panneaux
      for (let l = 0; l < 4; l++) {
        const louver = new THREE.Mesh(
          regGeo(new THREE.BoxGeometry(0.055, 0.035, 0.66)),
          matSteelDark
        );
        louver.position.set(side * 0.855, deckY + 1.38 + l * 0.075, doorZ);
        chassisGroup.add(louver);
      }
    }
  });

  // Équipement de toiture du long capot : cheminée d'échappement + 2 ventilateurs radiateurs
  const exhaustStack = new THREE.Mesh(
    regGeo(new THREE.CylinderGeometry(0.18, 0.22, 0.26, 16)),
    matSteelDark
  );
  exhaustStack.position.set(0, deckY + 2.04, -0.8);
  setShadow(exhaustStack);
  chassisGroup.add(exhaustStack);

  [-2.8, -4.6].forEach((fz) => {
    const shroud = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.56, 0.62, 0.18, 22)),
      matSteelDark
    );
    shroud.position.set(0, deckY + 1.98, fz);
    setShadow(shroud);
    chassisGroup.add(shroud);

    const grilleHub = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.20, 12)),
      matBrushedMetal
    );
    grilleHub.position.set(0, deckY + 1.99, fz);
    chassisGroup.add(grilleHub);
  });

  // --- Rambardes & main courantes tubulaires autour des passerelles ---
  const railPostGeo = regGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.94, 8));
  const railHeight = deckY + 0.92;
  const midRailHeight = deckY + 0.50;

  [-1.12, 1.12].forEach((rx) => {
    // Potelets le long des passerelles du long capot et du nez avant
    const zPositions = [6.35, 5.2, 4.05, 0.6, -0.6, -1.8, -3.0, -4.2, -5.4, -6.35];
    zPositions.forEach((pz, idx) => {
      const isCorner = idx === 0 || idx === zPositions.length - 1;
      const post = new THREE.Mesh(railPostGeo, isCorner ? matCitronSignal : matSteelDark);
      post.position.set(rx, deckY + 0.47, pz);
      setShadow(post);
      chassisGroup.add(post);
    });

    // Lisses horizontales le long du long capot (-6.35 à +0.95)
    [railHeight, midRailHeight].forEach((ry) => {
      const rearBar = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.02, 0.02, 7.35, 8)),
        matSteelDark
      );
      rearBar.rotation.x = Math.PI / 2;
      rearBar.position.set(rx, ry, -2.7);
      chassisGroup.add(rearBar);

      const frontBar = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.02, 0.02, 2.55, 8)),
        matSteelDark
      );
      frontBar.rotation.x = Math.PI / 2;
      frontBar.position.set(rx, ry, 5.1);
      chassisGroup.add(frontBar);
    });
  });

  // Garde-corps transversaux aux extrémités (+6.45 et -6.45)
  [6.45, -6.45].forEach((ez) => {
    [railHeight, midRailHeight].forEach((ry) => {
      const crossBar = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.022, 0.022, 2.26, 8)),
        matCitronSignal
      );
      crossBar.rotation.z = Math.PI / 2;
      crossBar.position.set(0, ry, ez);
      chassisGroup.add(crossBar);
    });
  });

  // --- Phares avant & faisceau lumineux subtil ---
  // Projecteur central nez avant + deux fanaux bas de traverse
  const mainLampHousing = new THREE.Mesh(
    regGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 16)),
    matSteelDark
  );
  mainLampHousing.rotation.x = Math.PI / 2;
  mainLampHousing.position.set(0, deckY + 1.12, 6.24);
  chassisGroup.add(mainLampHousing);

  const mainLampLens = new THREE.Mesh(
    regGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 16)),
    matHeadlightGlow
  );
  mainLampLens.rotation.x = Math.PI / 2;
  mainLampLens.position.set(0, deckY + 1.12, 6.32);
  chassisGroup.add(mainLampLens);

  [-0.74, 0.74].forEach((lx) => {
    const lowLamp = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.10, 0.10, 0.08, 14)),
      matHeadlightGlow
    );
    lowLamp.rotation.x = Math.PI / 2;
    lowLamp.position.set(lx, deckY + 0.16, 6.79);
    chassisGroup.add(lowLamp);
  });

  // Projecteur directionnel réel + léger cône volumétrique subtil
  const headlightBeam = new THREE.SpotLight(0xffe7b3, 18, 28, Math.PI / 7, 0.65, 1.4);
  headlightBeam.position.set(0, deckY + 1.12, 6.45);
  const targetObj = new THREE.Object3D();
  targetObj.position.set(0, 0.3, 18);
  chassisGroup.add(targetObj);
  headlightBeam.target = targetObj;
  chassisGroup.add(headlightBeam);

  const coneGeo = regGeo(new THREE.ConeGeometry(2.1, 10.5, 20, 1, true));
  coneGeo.translate(0, -5.25, 0);
  coneGeo.rotateX(-Math.PI / 2);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffebb8,
    transparent: true,
    opacity: 0.065,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  materials.push(coneMat);
  const headlightCone = new THREE.Mesh(coneGeo, coneMat);
  headlightCone.position.set(0, deckY + 1.12, 6.36);
  chassisGroup.add(headlightCone);

  root.add(chassisGroup);

  return {
    root,
    frontBogie,
    rearBogie,
    wheels,
    headlightBeam,
    headlightCone,
    wheelRadius,
    bogieSpacingHalf,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
