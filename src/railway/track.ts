import * as THREE from 'three';
import type { ProceduralTextureSet } from './textures';

export interface RailwayTrackAssembly {
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  curveLength: number;
  terminusU: number;
  dispose: () => void;
}

/**
 * Construit une voie métrique sénégalaise complète (1 000 mm) sur 170+ unités :
 * - Ciel crépusculaire sahélien à dégradé vertical (horizon chaud -> zénith pétrole)
 * - Lit de ballast latérite, traverses bois nuancées (InstancedMesh), selles acier & rails profilés en I
 * - Poteaux télégraphiques + câbles caténaires, lanternes chaudes de voie & silhouettes d'acacias
 * - Borne « THIÈS · ATELIERS & GARE · KM 70 » & véritable Gare Terminus 3D « LE CAFÉ DU RAIL » avec heurtoir
 */
export function buildMetricRailwayTrack(
  textures: ProceduralTextureSet,
  isMobile: boolean
): RailwayTrackAssembly {
  const group = new THREE.Group();
  group.name = 'ThiesMetricTrackV2';

  const controlPoints = [
    new THREE.Vector3(-64, 0, -82),
    new THREE.Vector3(-34, 0, -46),
    new THREE.Vector3(-12, 0, -18),
    new THREE.Vector3(2, 0, 2),
    new THREE.Vector3(14, 0, 24),
    new THREE.Vector3(34, 0, 52),
    new THREE.Vector3(58, 0, 82),
    new THREE.Vector3(82, 0, 114),
  ];
  const curve = new THREE.CatmullRomCurve3(controlPoints, false, 'catmullrom', 0.45);
  const curveLength = curve.getLength();
  const terminusU = 0.895;

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const regMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // --- 0. Dôme atmosphérique crépusculaire sahélien (fondu homogène avec le brouillard) ---
  const skyGeo = regGeo(new THREE.SphereGeometry(260, 24, 16));
  const skyMat = regMat(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x0b1a1d) },
        midColor: { value: new THREE.Color(0x142c31) },
        horizonColor: { value: new THREE.Color(0x1f3a3f) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = clamp(normalize(vWorldPos).y, -0.05, 1.0);
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.25, h));
          col = mix(col, topColor, smoothstep(0.22, 0.72, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  group.add(skyDome);

  // --- 1. Lit de ballast trapézoïdal ---
  const segments = isMobile ? 120 : 220;
  const ballastPos: number[] = [];
  const ballastUvs: number[] = [];
  const ballastIdx: number[] = [];
  const profileOffsets = [
    { x: -2.05, y: -0.02, u: 0.0 },
    { x: -1.28, y: 0.145, u: 0.25 },
    { x: 1.28, y: 0.145, u: 0.75 },
    { x: 2.05, y: -0.02, u: 1.0 },
  ];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
    profileOffsets.forEach((po) => {
      ballastPos.push(p.x + right.x * po.x, po.y, p.z + right.z * po.x);
      ballastUvs.push(po.u, t);
    });
  }
  for (let i = 0; i < segments; i++) {
    const row = i * 4;
    const next = (i + 1) * 4;
    for (let j = 0; j < 3; j++) {
      const a = row + j;
      const b = row + j + 1;
      const c = next + j;
      const d = next + j + 1;
      ballastIdx.push(a, b, c);
      ballastIdx.push(b, d, c);
    }
  }
  const ballastGeo = regGeo(new THREE.BufferGeometry());
  ballastGeo.setAttribute('position', new THREE.Float32BufferAttribute(ballastPos, 3));
  ballastGeo.setAttribute('uv', new THREE.Float32BufferAttribute(ballastUvs, 2));
  ballastGeo.setIndex(ballastIdx);
  ballastGeo.computeVertexNormals();

  const ballastMat = regMat(
    new THREE.MeshStandardMaterial({
      map: textures.ballastMap,
      bumpMap: textures.ballastBump,
      bumpScale: 0.09,
      roughness: 0.94,
      metalness: 0.02,
    })
  );
  const ballastMesh = new THREE.Mesh(ballastGeo, ballastMat);
  ballastMesh.receiveShadow = true;
  group.add(ballastMesh);

  // --- 2. Traverses bois à teinte variée (InstancedMesh) & selles métalliques ---
  const tieCount = isMobile ? 160 : 320;
  const tieGeo = regGeo(new THREE.BoxGeometry(1.94, 0.11, 0.22));
  const tieMat = regMat(
    new THREE.MeshStandardMaterial({
      map: textures.sleeperMap,
      roughness: 0.88,
      metalness: 0.06,
    })
  );
  const tiesInstanced = new THREE.InstancedMesh(tieGeo, tieMat, tieCount);
  tiesInstanced.receiveShadow = true;
  if (!isMobile) tiesInstanced.castShadow = true;

  const clipGeo = regGeo(new THREE.BoxGeometry(0.18, 0.035, 0.19));
  const clipMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x262a2d,
      roughness: 0.50,
      metalness: 0.80,
    })
  );
  const clipsInstanced = new THREE.InstancedMesh(clipGeo, clipMat, tieCount * 2);

  const dummy = new THREE.Object3D();
  const tieTone = new THREE.Color();
  const gaugeHalf = 0.5;

  for (let i = 0; i < tieCount; i++) {
    const t = i / (tieCount - 1);
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    // Légère irrégularité organique de pose (évite une répétition robotique)
    const jitterYaw = Math.sin(i * 17.3) * 0.018;
    const yaw = Math.atan2(tangent.x, tangent.z) + jitterYaw;

    dummy.position.set(pt.x, 0.125, pt.z);
    dummy.rotation.set(0, yaw, 0);
    dummy.updateMatrix();
    tiesInstanced.setMatrixAt(i, dummy.matrix);

    const v = 0.82 + ((i * 37) % 19) * 0.014;
    tieTone.setRGB(v, v * 0.96, v * 0.91);
    tiesInstanced.setColorAt(i, tieTone);

    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
    [-gaugeHalf, gaugeHalf].forEach((offset, railIdx) => {
      dummy.position.set(pt.x + right.x * offset, 0.195, pt.z + right.z * offset);
      dummy.rotation.set(0, yaw, 0);
      dummy.updateMatrix();
      clipsInstanced.setMatrixAt(i * 2 + railIdx, dummy.matrix);
    });
  }
  tiesInstanced.instanceMatrix.needsUpdate = true;
  if (tiesInstanced.instanceColor) tiesInstanced.instanceColor.needsUpdate = true;
  clipsInstanced.instanceMatrix.needsUpdate = true;
  group.add(tiesInstanced);
  group.add(clipsInstanced);

  // --- 3. Double file de rails profilés en I (patin + âme + champignon à y = 0.30) ---
  const railFootMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0x3b2f27, roughness: 0.72, metalness: 0.65 })
  );
  const railHeadMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0xb6c0c6, roughness: 0.20, metalness: 0.92 })
  );

  [-gaugeHalf, gaugeHalf].forEach((offset) => {
    const footPts: THREE.Vector3[] = [];
    const headPts: THREE.Vector3[] = [];
    const sampleCount = 100;
    for (let i = 0; i <= sampleCount; i++) {
      const t = i / sampleCount;
      const pt = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
      footPts.push(new THREE.Vector3(pt.x + right.x * offset, 0.225, pt.z + right.z * offset));
      headPts.push(new THREE.Vector3(pt.x + right.x * offset, 0.278, pt.z + right.z * offset));
    }
    const footGeo = regGeo(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(footPts), segments, 0.036, 5, false)
    );
    const headGeo = regGeo(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(headPts), segments, 0.025, 6, false)
    );
    const footMesh = new THREE.Mesh(footGeo, railFootMat);
    const headMesh = new THREE.Mesh(headGeo, railHeadMat);
    if (!isMobile) headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    group.add(footMesh, headMesh);
  });

  // --- 4. Poteaux télégraphiques, lanternes chaudes & acacias du Sénégal ---
  const poleWoodMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0x5d442d, roughness: 0.85, metalness: 0.08 })
  );
  const lampGlowMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff0c4,
      emissive: 0xffc663,
      emissiveIntensity: 1.9,
      roughness: 0.2,
    })
  );
  const acaciaMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0x1e342d, roughness: 0.95 })
  );

  const wireLeftPts: THREE.Vector3[] = [];
  const poleStops = [0.16, 0.28, 0.40, 0.52, 0.64, 0.76];
  poleStops.forEach((ptU, idx) => {
    const p = curve.getPointAt(ptU);
    const tan = curve.getTangentAt(ptU).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();
    const polePos = new THREE.Vector3(p.x + right.x * 3.8, 0, p.z + right.z * 3.8);

    const mast = new THREE.Mesh(regGeo(new THREE.CylinderGeometry(0.08, 0.11, 5.4, 8)), poleWoodMat);
    mast.position.set(polePos.x, 2.7, polePos.z);
    group.add(mast);

    const crossArm = new THREE.Mesh(regGeo(new THREE.BoxGeometry(1.1, 0.08, 0.08)), poleWoodMat);
    crossArm.position.set(polePos.x, 5.05, polePos.z);
    crossArm.rotation.y = Math.atan2(tan.x, tan.z);
    group.add(crossArm);

    wireLeftPts.push(new THREE.Vector3(polePos.x, 5.02, polePos.z));

    // Lanterne de voie chaude tous les 2 poteaux
    if (idx % 2 === 1) {
      const lantern = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.16, 10, 10)), lampGlowMat);
      lantern.position.set(polePos.x - right.x * 0.65, 3.85, polePos.z - right.z * 0.65);
      group.add(lantern);

      if (!isMobile) {
        const ptLight = new THREE.PointLight(0xffcb78, 5.5, 16, 1.8);
        ptLight.position.set(lantern.position.x, 3.6, lantern.position.z);
        group.add(ptLight);
      }
    }

    // Silhouettes d'acacias sahéliens organiques (grappes feuillues multi-niveaux au loin)
    const treePos = new THREE.Vector3(p.x + right.x * 24, 0, p.z + right.z * 24);
    const trunk = new THREE.Mesh(regGeo(new THREE.CylinderGeometry(0.12, 0.22, 3.6, 7)), poleWoodMat);
    trunk.position.set(treePos.x, 1.8, treePos.z);
    trunk.rotation.z = 0.08 * (idx % 2 === 0 ? 1 : -1);
    group.add(trunk);

    [
      { dx: 0, dy: 3.9, dz: 0, rx: 3.1, ry: 0.65 },
      { dx: 1.5, dy: 3.65, dz: 0.7, rx: 2.1, ry: 0.55 },
      { dx: -1.4, dy: 3.7, dz: -0.6, rx: 2.2, ry: 0.52 },
    ].forEach((cl) => {
      const crown = new THREE.Mesh(regGeo(new THREE.IcosahedronGeometry(1, 1)), acaciaMat);
      crown.scale.set(cl.rx, cl.ry, cl.rx * 0.85);
      crown.position.set(treePos.x + cl.dx, cl.dy, treePos.z + cl.dz);
      group.add(crown);
    });
  });

  if (wireLeftPts.length >= 2) {
    const wireGeo = regGeo(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wireLeftPts), 60, 0.014, 4, false)
    );
    const wireMesh = new THREE.Mesh(wireGeo, clipMat);
    group.add(wireMesh);
  }

  // --- 5. Borne kilométrique historique « THIÈS · ATELIERS & GARE · KM 70 » (u = 0.44) ---
  const signU = 0.45;
  const signPt = curve.getPointAt(signU);
  const signTan = curve.getTangentAt(signU).normalize();
  const signRight = new THREE.Vector3().crossVectors(signTan, up).normalize();

  const mileGroup = new THREE.Group();
  mileGroup.position.set(signPt.x + signRight.x * 2.55, 0, signPt.z + signRight.z * 2.55);
  mileGroup.rotation.y = Math.atan2(signTan.x, signTan.z) + Math.PI / 2;

  const boardMat = regMat(
    new THREE.MeshStandardMaterial({ map: textures.stationSignMap, roughness: 0.42, metalness: 0.2 })
  );
  [-0.85, 0.85].forEach((px) => {
    const post = new THREE.Mesh(regGeo(new THREE.CylinderGeometry(0.055, 0.065, 2.8, 10)), clipMat);
    post.position.set(px, 1.4, 0);
    mileGroup.add(post);
  });
  const board = new THREE.Mesh(regGeo(new THREE.BoxGeometry(2.25, 0.86, 0.09)), boardMat);
  board.position.set(0, 2.28, 0);
  mileGroup.add(board);
  group.add(mileGroup);

  // --- 6. TERMINUS 3D « LE CAFÉ DU RAIL » (u = 0.86 .. 0.96) ---
  const termPt = curve.getPointAt(terminusU + 0.01);
  const termTan = curve.getTangentAt(terminusU + 0.01).normalize();
  const termRight = new THREE.Vector3().crossVectors(termTan, up).normalize();
  const termYaw = Math.atan2(termTan.x, termTan.z);

  const terminusGroup = new THREE.Group();
  terminusGroup.position.copy(termPt);
  terminusGroup.rotation.y = termYaw;

  // Quai surélevé côté opposé à la caméra (-X local) afin de former un décor architectural
  // derrière la locomotive stationnée au Terminus sans masquer le train.
  const platMat = regMat(new THREE.MeshStandardMaterial({ color: 0x3b3530, roughness: 0.85 }));
  const platEdgeMat = regMat(new THREE.MeshStandardMaterial({ color: 0xdad916, roughness: 0.45 }));
  const timberMat = regMat(new THREE.MeshStandardMaterial({ color: 0x916e47, roughness: 0.72 }));
  const tealColMat = regMat(new THREE.MeshStandardMaterial({ color: 0x264b54, roughness: 0.52, metalness: 0.35 }));
  const termSignMat = regMat(
    new THREE.MeshStandardMaterial({
      map: textures.terminusSignMap,
      emissiveMap: textures.terminusSignMap,
      emissive: 0xffffff,
      emissiveIntensity: 0.42,
      roughness: 0.82,
      metalness: 0.05,
    })
  );

  const platformDeck = new THREE.Mesh(regGeo(new THREE.BoxGeometry(5.2, 0.62, 19.5)), platMat);
  platformDeck.position.set(-4.35, 0.31, 0);
  platformDeck.receiveShadow = true;
  terminusGroup.add(platformDeck);

  const tactileEdge = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.18, 0.04, 19.4)), platEdgeMat);
  tactileEdge.position.set(-1.82, 0.63, 0);
  terminusGroup.add(tactileEdge);

  // Colonnes pétrole + auvent bois claustra façon Café du Rail
  [-6.8, -2.2, 2.2, 6.8].forEach((cz) => {
    const col = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.28, 4.3, 0.28)), tealColMat);
    col.position.set(-2.75, 2.7, cz);
    terminusGroup.add(col);
  });

  // Lames de bois du claustra de quai + poutres longitudinales d'appui
  for (let s = 0; s < 15; s++) {
    const slat = new THREE.Mesh(regGeo(new THREE.BoxGeometry(4.0, 0.11, 0.18)), timberMat);
    slat.position.set(-4.1, 4.85, -8.2 + s * 1.18);
    terminusGroup.add(slat);
  }
  [-2.8, -5.4].forEach((bx) => {
    const longBeam = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.16, 0.18, 17.6)), timberMat);
    longBeam.position.set(bx, 4.72, 0);
    terminusGroup.add(longBeam);
  });

  // Enseigne monumentale de Terminus orientée vers la caméra (+X)
  const terminusSign = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.14, 1.65, 7.2)), termSignMat);
  terminusSign.position.set(-2.55, 4.25, 0.2);
  terminusGroup.add(terminusSign);

  // Lanternes chaudes suspendues sous le quai du terminus
  [-4.0, 0.2, 4.4].forEach((lz) => {
    const pendant = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.20, 12, 12)), lampGlowMat);
    pendant.position.set(-2.85, 3.85, lz);
    terminusGroup.add(pendant);
  });

  if (!isMobile) {
    const termLight = new THREE.PointLight(0xffcf80, 18, 28, 1.3);
    termLight.position.set(-1.6, 4.0, 1.2);
    terminusGroup.add(termLight);
  }

  // Heurtoir (butoir ferroviaire) en fin de voie à z = +8.6 du terminus (devant la locomotive arrêtée)
  const bufferStop = new THREE.Group();
  bufferStop.position.set(0, 0.30, 8.6);
  const stopCross = new THREE.Mesh(regGeo(new THREE.BoxGeometry(1.75, 0.34, 0.22)), new THREE.MeshStandardMaterial({ color: 0x862b25, roughness: 0.5 }));
  stopCross.position.set(0, 0.85, 0);
  const stopBarYellow = new THREE.Mesh(regGeo(new THREE.BoxGeometry(1.78, 0.12, 0.24)), platEdgeMat);
  stopBarYellow.position.set(0, 0.85, 0);
  bufferStop.add(stopCross, stopBarYellow);
  [-0.52, 0.52].forEach((bx) => {
    const strut = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.12, 1.15, 0.14)), clipMat);
    strut.position.set(bx, 0.45, 0.35);
    strut.rotation.x = 0.48;
    bufferStop.add(strut);
  });
  terminusGroup.add(bufferStop);

  group.add(terminusGroup);

  // Sol étendu se fondant dans la brume d'horizon sahélienne
  const groundGeo = regGeo(new THREE.PlaneGeometry(520, 520));
  groundGeo.rotateX(-Math.PI / 2);
  const groundMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x172e32,
      roughness: 0.96,
      metalness: 0.02,
    })
  );
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.set(termRight.x * 0 + 12, -0.03, 18);
  ground.receiveShadow = true;
  group.add(ground);

  return {
    group,
    curve,
    curveLength,
    terminusU,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
