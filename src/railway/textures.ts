import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D context unavailable for procedural textures');
  return [canvas, ctx];
}

export interface ProceduralTextureSet {
  ballastMap: THREE.CanvasTexture;
  ballastBump: THREE.CanvasTexture;
  sleeperMap: THREE.CanvasTexture;
  hullMap: THREE.CanvasTexture;
  hullBump: THREE.CanvasTexture;
  hullRoughness: THREE.CanvasTexture;
  catwalkBump: THREE.CanvasTexture;
  cabPlateMap: THREE.CanvasTexture;
  numberBoardMap: THREE.CanvasTexture;
  stationSignMap: THREE.CanvasTexture;
  terminusSignMap: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(isMobile: boolean): ProceduralTextureSet {
  const texSize = isMobile ? 256 : 512;

  let seed = 18851947;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 1. Ballast latérite & basalte de Thiès (Albedo + Bump)
  const [bCanvas, bCtx] = makeCanvas(texSize, texSize);
  const [bbCanvas, bbCtx] = makeCanvas(texSize, texSize);
  bCtx.fillStyle = '#4e4339';
  bCtx.fillRect(0, 0, texSize, texSize);
  bbCtx.fillStyle = '#707070';
  bbCtx.fillRect(0, 0, texSize, texSize);

  const stonePalette = ['#685748', '#7b644e', '#433b35', '#8c7258', '#332e2a', '#997c60', '#544a42'];
  const stoneCount = isMobile ? 2400 : 5800;
  for (let i = 0; i < stoneCount; i++) {
    const x = rand() * texSize;
    const y = rand() * texSize;
    const r = 1.3 + rand() * (isMobile ? 2.5 : 4.0);
    bCtx.fillStyle = stonePalette[Math.floor(rand() * stonePalette.length)];
    bCtx.beginPath();
    bCtx.ellipse(x, y, r, r * (0.6 + rand() * 0.55), rand() * Math.PI, 0, Math.PI * 2);
    bCtx.fill();

    const lum = Math.floor(80 + rand() * 165);
    bbCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
    bbCtx.beginPath();
    bbCtx.arc(x, y, r * 0.9, 0, Math.PI * 2);
    bbCtx.fill();
  }
  const ballastMap = new THREE.CanvasTexture(bCanvas);
  ballastMap.wrapS = THREE.RepeatWrapping;
  ballastMap.wrapT = THREE.RepeatWrapping;
  ballastMap.repeat.set(3, 46);
  ballastMap.colorSpace = THREE.SRGBColorSpace;

  const ballastBump = new THREE.CanvasTexture(bbCanvas);
  ballastBump.wrapS = THREE.RepeatWrapping;
  ballastBump.wrapT = THREE.RepeatWrapping;
  ballastBump.repeat.set(3, 46);

  // 2. Traverses bois veiné créosote
  const [sCanvas, sCtx] = makeCanvas(256, 128);
  sCtx.fillStyle = '#4a3524';
  sCtx.fillRect(0, 0, 256, 128);
  for (let y = 0; y < 128; y += 2) {
    const v = Math.floor(32 + rand() * 34);
    sCtx.fillStyle = `rgba(${v + 24}, ${v + 8}, ${v - 6}, 0.45)`;
    sCtx.fillRect(0, y, 256, 1 + rand() * 1.5);
  }
  for (let k = 0; k < 14; k++) {
    sCtx.fillStyle = 'rgba(22, 14, 9, 0.35)';
    sCtx.fillRect(rand() * 220, rand() * 120, 18 + rand() * 35, 2);
  }
  const sleeperMap = new THREE.CanvasTexture(sCanvas);
  sleeperMap.colorSpace = THREE.SRGBColorSpace;

  // 3. Tôle industrielle peinte : BaseColor + Bump (rivets/joints) + Roughness (patine réaliste)
  const [hCanvas, hCtx] = makeCanvas(texSize, texSize);
  const [hbCanvas, hbCtx] = makeCanvas(texSize, texSize);
  const [hrCanvas, hrCtx] = makeCanvas(texSize, texSize);

  hCtx.fillStyle = '#2d5d69';
  hCtx.fillRect(0, 0, texSize, texSize);
  hbCtx.fillStyle = '#808080';
  hbCtx.fillRect(0, 0, texSize, texSize);
  // Roughness de base (~0.40 pour peinture industrielle satinée)
  hrCtx.fillStyle = '#686868';
  hrCtx.fillRect(0, 0, texSize, texSize);

  // Légère variation de grain de tôle roulée
  for (let i = 0; i < (isMobile ? 700 : 1800); i++) {
    const x = rand() * texSize;
    const y = rand() * texSize;
    const w = 8 + rand() * 24;
    const alpha = 0.03 + rand() * 0.04;
    hCtx.fillStyle = rand() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(10,20,24,${alpha})`;
    hCtx.fillRect(x, y, w, 2);

    const rv = Math.floor(92 + rand() * 36);
    hrCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
    hrCtx.fillRect(x, y, w, 3);
  }

  // Joints de panneaux soudés et rangées de rivets en relief
  const panels = 4;
  const pStep = texSize / panels;
  for (let i = 0; i <= panels; i++) {
    const pos = i * pStep;
    hCtx.strokeStyle = 'rgba(12, 24, 28, 0.45)';
    hCtx.lineWidth = Math.max(1.5, texSize / 240);
    hCtx.beginPath();
    hCtx.moveTo(pos, 0);
    hCtx.lineTo(pos, texSize);
    hCtx.stroke();

    hbCtx.strokeStyle = '#383838';
    hbCtx.lineWidth = Math.max(2, texSize / 200);
    hbCtx.beginPath();
    hbCtx.moveTo(pos, 0);
    hbCtx.lineTo(pos, texSize);
    hbCtx.stroke();

    // Rivets des deux côtés du joint
    for (let ry = 10; ry < texSize; ry += 18) {
      hbCtx.fillStyle = '#d8d8d8';
      hbCtx.beginPath();
      hbCtx.arc(pos + 6, ry, 2.1, 0, Math.PI * 2);
      hbCtx.fill();

      hCtx.fillStyle = 'rgba(230, 244, 248, 0.22)';
      hCtx.fillRect(pos + 5, ry - 1, 2, 2);
    }
  }

  // Patine poussière sèche sahélienne discrète sur le bas des caisses (augmente la rugosité)
  const dustGrad = hCtx.createLinearGradient(0, texSize * 0.7, 0, texSize);
  dustGrad.addColorStop(0, 'rgba(92, 72, 52, 0)');
  dustGrad.addColorStop(1, 'rgba(92, 72, 52, 0.28)');
  hCtx.fillStyle = dustGrad;
  hCtx.fillRect(0, texSize * 0.7, texSize, texSize * 0.3);

  const roughGrad = hrCtx.createLinearGradient(0, texSize * 0.68, 0, texSize);
  roughGrad.addColorStop(0, 'rgba(210, 210, 210, 0)');
  roughGrad.addColorStop(1, 'rgba(210, 210, 210, 0.65)');
  hrCtx.fillStyle = roughGrad;
  hrCtx.fillRect(0, texSize * 0.68, texSize, texSize * 0.32);

  const hullMap = new THREE.CanvasTexture(hCanvas);
  hullMap.colorSpace = THREE.SRGBColorSpace;
  hullMap.wrapS = THREE.RepeatWrapping;
  hullMap.wrapT = THREE.RepeatWrapping;

  const hullBump = new THREE.CanvasTexture(hbCanvas);
  hullBump.wrapS = THREE.RepeatWrapping;
  hullBump.wrapT = THREE.RepeatWrapping;

  const hullRoughness = new THREE.CanvasTexture(hrCanvas);
  hullRoughness.wrapS = THREE.RepeatWrapping;
  hullRoughness.wrapT = THREE.RepeatWrapping;

  // 4. Tôle larmée / caillebotis antidérapant des passerelles
  const [cwCanvas, cwCtx] = makeCanvas(128, 128);
  cwCtx.fillStyle = '#555555';
  cwCtx.fillRect(0, 0, 128, 128);
  cwCtx.strokeStyle = '#d4d4d4';
  cwCtx.lineWidth = 2;
  for (let x = 0; x < 128; x += 16) {
    for (let y = 0; y < 128; y += 16) {
      cwCtx.beginPath();
      cwCtx.moveTo(x + 3, y + 3);
      cwCtx.lineTo(x + 11, y + 11);
      cwCtx.stroke();
      cwCtx.beginPath();
      cwCtx.moveTo(x + 11, y + 3);
      cwCtx.lineTo(x + 3, y + 11);
      cwCtx.stroke();
    }
  }
  const catwalkBump = new THREE.CanvasTexture(cwCanvas);
  catwalkBump.wrapS = THREE.RepeatWrapping;
  catwalkBump.wrapT = THREE.RepeatWrapping;
  catwalkBump.repeat.set(4, 24);

  // 5. Plaque constructeur émaillée sur flanc de cabine
  const [pCanvas, pCtx] = makeCanvas(512, 168);
  pCtx.fillStyle = '#142a30';
  pCtx.fillRect(0, 0, 512, 168);
  pCtx.strokeStyle = '#c89e56';
  pCtx.lineWidth = 8;
  pCtx.strokeRect(8, 8, 496, 152);
  pCtx.fillStyle = '#faf7f0';
  pCtx.font = 'bold 34px Georgia, serif';
  pCtx.textAlign = 'center';
  pCtx.fillText('LE CAFÉ DU RAIL', 256, 68);
  pCtx.fillStyle = '#dad916';
  pCtx.font = '600 22px monospace';
  pCtx.fillText('BB 1104 · VOIE MÉTRIQUE · THIÈS', 256, 118);
  const cabPlateMap = new THREE.CanvasTexture(pCanvas);
  cabPlateMap.colorSpace = THREE.SRGBColorSpace;

  // 6. Boîte lumineuse matricule avant « BB 1104 »
  const [nCanvas, nCtx] = makeCanvas(256, 96);
  nCtx.fillStyle = '#11191c';
  nCtx.fillRect(0, 0, 256, 96);
  nCtx.strokeStyle = '#475559';
  nCtx.lineWidth = 6;
  nCtx.strokeRect(4, 4, 248, 88);
  nCtx.fillStyle = '#fff3cf';
  nCtx.font = 'bold 46px monospace';
  nCtx.textAlign = 'center';
  nCtx.fillText('BB 1104', 128, 63);
  const numberBoardMap = new THREE.CanvasTexture(nCanvas);
  numberBoardMap.colorSpace = THREE.SRGBColorSpace;

  // 7. Panneau kilométrique « THIÈS · ATELIERS · KM 70 »
  const [stCanvas, stCtx] = makeCanvas(512, 192);
  stCtx.fillStyle = '#142b31';
  stCtx.fillRect(0, 0, 512, 192);
  stCtx.strokeStyle = '#faf7f0';
  stCtx.lineWidth = 10;
  stCtx.strokeRect(10, 10, 492, 172);
  stCtx.fillStyle = '#faf7f0';
  stCtx.font = 'bold 54px Georgia, serif';
  stCtx.textAlign = 'center';
  stCtx.fillText('THIÈS', 256, 86);
  stCtx.fillStyle = '#dad916';
  stCtx.font = '600 23px monospace';
  stCtx.fillText('ATELIERS & GARE · KM 70', 256, 138);
  const stationSignMap = new THREE.CanvasTexture(stCanvas);
  stationSignMap.colorSpace = THREE.SRGBColorSpace;

  // 8. Fronton lumineux du Terminus 3D « LE CAFÉ DU RAIL · TERMINUS THIÈS »
  const [tCanvas, tCtx] = makeCanvas(1024, 256);
  tCtx.fillStyle = '#233b41';
  tCtx.fillRect(0, 0, 1024, 256);
  // Bande bois chaud façon claustra en haut et en bas
  tCtx.fillStyle = '#826544';
  tCtx.fillRect(0, 0, 1024, 24);
  tCtx.fillRect(0, 232, 1024, 24);
  tCtx.strokeStyle = '#dad916';
  tCtx.lineWidth = 5;
  tCtx.strokeRect(24, 34, 976, 188);
  tCtx.fillStyle = '#faf7f0';
  tCtx.font = 'bold 64px Georgia, serif';
  tCtx.textAlign = 'center';
  tCtx.fillText('LE CAFÉ DU RAIL', 512, 118);
  tCtx.fillStyle = '#dad916';
  tCtx.font = '600 28px monospace';
  tCtx.fillText('TERMINUS · RUE YACINE BOUBOU · THIÈS', 512, 178);
  const terminusSignMap = new THREE.CanvasTexture(tCanvas);
  terminusSignMap.colorSpace = THREE.SRGBColorSpace;

  return {
    ballastMap,
    ballastBump,
    sleeperMap,
    hullMap,
    hullBump,
    hullRoughness,
    catwalkBump,
    cabPlateMap,
    numberBoardMap,
    stationSignMap,
    terminusSignMap,
    dispose: () => {
      ballastMap.dispose();
      ballastBump.dispose();
      sleeperMap.dispose();
      hullMap.dispose();
      hullBump.dispose();
      hullRoughness.dispose();
      catwalkBump.dispose();
      cabPlateMap.dispose();
      numberBoardMap.dispose();
      stationSignMap.dispose();
      terminusSignMap.dispose();
    },
  };
}
