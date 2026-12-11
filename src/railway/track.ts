import * as THREE from 'three';
import type { ProceduralTextureSet } from './textures';

export interface RailwayTrackAssembly {
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  curveLength: number;
  dispose: () => void;
}

/**
 * Construit une véritable voie métrique (1 000 mm) le long d'une spline 3D :
 * lit de ballast trapézoïdal, traverses bois en InstancedMesh, selles/attaches métalliques,
 * double file de rails acier extrudés et signalétique de gare « THIÈS ».
 */
export function buildMetricRailwayTrack(
  textures: ProceduralTextureSet,
  isMobile: boolean
): RailwayTrackAssembly {
  const group = new THREE.Group();
  group.name = 'ThiesMetricTrack';

  // Grande courbe S élégante qui traverse l'accueil puis file vers le récit historique
  const controlPoints = [
    new THREE.Vector3(-42, 0, -56),
    new THREE.Vector3(-18, 0, -28),
    new THREE.Vector3(-2, 0, -8),
    new THREE.Vector3(6, 0, 8),
    new THREE.Vector3(16, 0, 26),
    new THREE.Vector3(38, 0, 52),
  ];
  const curve = new THREE.CatmullRomCurve3(controlPoints, false, 'catmullrom', 0.45);
  const curveLength = curve.getLength();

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

  // --- 1. Lit de ballast trapézoïdal extrudé sur la courbe ---
  const segments = isMobile ? 96 : 160;
  const ballastPos: number[] = [];
  const ballastUvs: number[] = [];
  const ballastIdx: number[] = [];

  const profileOffsets = [
    { x: -1.95, y: -0.02, u: 0.0 },
    { x: -1.25, y: 0.14, u: 0.25 },
    { x: 1.25, y: 0.14, u: 0.75 },
    { x: 1.95, y: -0.02, u: 1.0 },
  ];

  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

    profileOffsets.forEach((po) => {
      const vx = p.x + right.x * po.x;
      const vy = po.y;
      const vz = p.z + right.z * po.x;
      ballastPos.push(vx, vy, vz);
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
      // Ordre trigonométrique garantissant la normale vers +Y (visible depuis le dessus)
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
      bumpScale: 0.08,
      roughness: 0.94,
      metalness: 0.02,
    })
  );
  const ballastMesh = new THREE.Mesh(ballastGeo, ballastMat);
  ballastMesh.receiveShadow = true;
  group.add(ballastMesh);

  // --- 2. Traverses bois (InstancedMesh) & Selles d'attache métalliques ---
  const tieCount = isMobile ? 110 : 210;
  const tieGeo = regGeo(new THREE.BoxGeometry(1.92, 0.11, 0.22));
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

  const clipGeo = regGeo(new THREE.BoxGeometry(0.16, 0.04, 0.18));
  const clipMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x26292b,
      roughness: 0.52,
      metalness: 0.78,
    })
  );
  const clipsInstanced = new THREE.InstancedMesh(clipGeo, clipMat, tieCount * 2);

  const dummy = new THREE.Object3D();
  const gaugeHalf = 0.5;
  for (let i = 0; i < tieCount; i++) {
    const t = i / (tieCount - 1);
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const yaw = Math.atan2(tangent.x, tangent.z);

    dummy.position.set(pt.x, 0.125, pt.z);
    dummy.rotation.set(0, yaw, 0);
    dummy.updateMatrix();
    tiesInstanced.setMatrixAt(i, dummy.matrix);

    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
    [-gaugeHalf, gaugeHalf].forEach((offset, railIdx) => {
      dummy.position.set(
        pt.x + right.x * offset,
        0.185,
        pt.z + right.z * offset
      );
      dummy.rotation.set(0, yaw, 0);
      dummy.updateMatrix();
      clipsInstanced.setMatrixAt(i * 2 + railIdx, dummy.matrix);
    });
  }
  tiesInstanced.instanceMatrix.needsUpdate = true;
  clipsInstanced.instanceMatrix.needsUpdate = true;
  group.add(tiesInstanced);
  group.add(clipsInstanced);

  // --- 3. Deux files de rails profilés en acier brillant ---
  const railMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xa2acb2,
      roughness: 0.25,
      metalness: 0.88,
    })
  );

  [-gaugeHalf, gaugeHalf].forEach((offset) => {
    const offsetPts: THREE.Vector3[] = [];
    const sampleCount = 80;
    for (let i = 0; i <= sampleCount; i++) {
      const t = i / sampleCount;
      const pt = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
      offsetPts.push(new THREE.Vector3(pt.x + right.x * offset, 0.22, pt.z + right.z * offset));
    }
    const railCurve = new THREE.CatmullRomCurve3(offsetPts);
    const railGeo = regGeo(new THREE.TubeGeometry(railCurve, segments, 0.042, 6, false));
    const railMesh = new THREE.Mesh(railGeo, railMat);
    if (!isMobile) railMesh.castShadow = true;
    railMesh.receiveShadow = true;
    group.add(railMesh);
  });

  // --- 4. Borne & signalétique ferroviaire de quai « THIÈS · ESCALE » ---
  // Placée côté opposé à la caméra (+signRight) pour apparaître en second plan sans gêner le train
  const signT = 0.63;
  const signPt = curve.getPointAt(signT);
  const signTan = curve.getTangentAt(signT).normalize();
  const signRight = new THREE.Vector3().crossVectors(signTan, up).normalize();

  const postGroup = new THREE.Group();
  postGroup.position.set(
    signPt.x + signRight.x * 2.45,
    0,
    signPt.z + signRight.z * 2.45
  );
  postGroup.rotation.y = Math.atan2(signTan.x, signTan.z) + Math.PI / 2;

  const poleMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0x263235, roughness: 0.55, metalness: 0.72 })
  );
  const boardMat = regMat(
    new THREE.MeshStandardMaterial({
      map: textures.stationSignMap,
      roughness: 0.42,
      metalness: 0.24,
    })
  );

  [-0.85, 0.85].forEach((px) => {
    const pole = new THREE.Mesh(regGeo(new THREE.CylinderGeometry(0.055, 0.065, 2.75, 10)), poleMat);
    pole.position.set(px, 1.35, 0);
    if (!isMobile) pole.castShadow = true;
    postGroup.add(pole);
  });

  const board = new THREE.Mesh(regGeo(new THREE.BoxGeometry(2.15, 0.82, 0.09)), boardMat);
  board.position.set(0, 2.22, 0);
  if (!isMobile) board.castShadow = true;
  postGroup.add(board);

  // Petit feu de signalétique ferroviaire citron à côté de la borne
  const lampHead = new THREE.Mesh(
    regGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 12)),
    poleMat
  );
  lampHead.rotation.z = Math.PI / 2;
  lampHead.position.set(1.02, 2.78, 0);
  postGroup.add(lampHead);

  const signalLensMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xdad916,
      emissive: 0xdad916,
      emissiveIntensity: 1.4,
    })
  );
  const signalLens = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.08, 10, 10)), signalLensMat);
  signalLens.position.set(1.08, 2.78, 0);
  postGroup.add(signalLens);

  group.add(postGroup);

  // Plan de sol terrestre discret se fondant dans le brouillard pétrole nuit
  const groundGeo = regGeo(new THREE.PlaneGeometry(240, 240));
  groundGeo.rotateX(-Math.PI / 2);
  const groundMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x162b30,
      roughness: 0.96,
      metalness: 0.02,
    })
  );
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.y = -0.025;
  ground.receiveShadow = true;
  group.add(ground);

  return {
    group,
    curve,
    curveLength,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
