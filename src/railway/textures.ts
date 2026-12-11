import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D context unavailable for procedural textures');
  }
  return [canvas, ctx];
}

export interface ProceduralTextureSet {
  ballastMap: THREE.CanvasTexture;
  ballastBump: THREE.CanvasTexture;
  sleeperMap: THREE.CanvasTexture;
  hullMap: THREE.CanvasTexture;
  cabPlateMap: THREE.CanvasTexture;
  stationSignMap: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(isMobile: boolean): ProceduralTextureSet {
  const texSize = isMobile ? 256 : 512;

  // 1. Ballast gravel texture (warm Thiès laterite & basalt stone mix)
  const [bCanvas, bCtx] = makeCanvas(texSize, texSize);
  const [bbCanvas, bbCtx] = makeCanvas(texSize, texSize);
  bCtx.fillStyle = '#4c453d';
  bCtx.fillRect(0, 0, texSize, texSize);
  bbCtx.fillStyle = '#787878';
  bbCtx.fillRect(0, 0, texSize, texSize);

  const stoneColors = ['#5e5449', '#6e6050', '#3f3b37', '#7b6a55', '#2f2d2a', '#8c765d'];
  const stoneCount = isMobile ? 2200 : 5200;
  // Deterministic LCG PRNG so appearance is identical across reloads
  let seed = 18851923;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < stoneCount; i++) {
    const x = rand() * texSize;
    const y = rand() * texSize;
    const r = 1.4 + rand() * (isMobile ? 2.6 : 4.2);
    const col = stoneColors[Math.floor(rand() * stoneColors.length)];
    bCtx.fillStyle = col;
    bCtx.beginPath();
    bCtx.ellipse(x, y, r, r * (0.65 + rand() * 0.5), rand() * Math.PI, 0, Math.PI * 2);
    bCtx.fill();

    const lum = Math.floor(85 + rand() * 145);
    bbCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
    bbCtx.beginPath();
    bbCtx.arc(x, y, r * 0.9, 0, Math.PI * 2);
    bbCtx.fill();
  }

  const ballastMap = new THREE.CanvasTexture(bCanvas);
  ballastMap.wrapS = THREE.RepeatWrapping;
  ballastMap.wrapT = THREE.RepeatWrapping;
  ballastMap.repeat.set(3, 36);
  ballastMap.colorSpace = THREE.SRGBColorSpace;

  const ballastBump = new THREE.CanvasTexture(bbCanvas);
  ballastBump.wrapS = THREE.RepeatWrapping;
  ballastBump.wrapT = THREE.RepeatWrapping;
  ballastBump.repeat.set(3, 36);

  // 2. Hardwood railway sleeper texture
  const [sCanvas, sCtx] = makeCanvas(256, 128);
  sCtx.fillStyle = '#473324';
  sCtx.fillRect(0, 0, 256, 128);
  for (let y = 0; y < 128; y += 3) {
    const shade = Math.floor(35 + rand() * 30);
    sCtx.fillStyle = `rgba(${shade + 20}, ${shade + 5}, ${shade - 8}, 0.45)`;
    sCtx.fillRect(0, y, 256, 1 + rand() * 2);
  }
  const sleeperMap = new THREE.CanvasTexture(sCanvas);
  sleeperMap.colorSpace = THREE.SRGBColorSpace;

  // 3. Weathered painted steel hull texture (subtle panel seams & rivets, luminous petrol teal)
  const [hCanvas, hCtx] = makeCanvas(texSize, texSize);
  hCtx.fillStyle = '#316573';
  hCtx.fillRect(0, 0, texSize, texSize);
  const panels = 4;
  const pStep = texSize / panels;
  hCtx.strokeStyle = 'rgba(10, 22, 26, 0.42)';
  hCtx.lineWidth = Math.max(1, texSize / 220);
  for (let i = 0; i <= panels; i++) {
    const pos = i * pStep;
    hCtx.beginPath();
    hCtx.moveTo(pos, 0);
    hCtx.lineTo(pos, texSize);
    hCtx.stroke();
    hCtx.fillStyle = 'rgba(235, 245, 248, 0.18)';
    for (let ry = 12; ry < texSize; ry += 22) {
      hCtx.fillRect(pos + 4, ry, 2, 2);
    }
  }
  // Subtle lower dust/patina gradient
  const dustGrad = hCtx.createLinearGradient(0, texSize * 0.72, 0, texSize);
  dustGrad.addColorStop(0, 'rgba(65, 52, 38, 0)');
  dustGrad.addColorStop(1, 'rgba(65, 52, 38, 0.25)');
  hCtx.fillStyle = dustGrad;
  hCtx.fillRect(0, texSize * 0.72, texSize, texSize * 0.28);

  const hullMap = new THREE.CanvasTexture(hCanvas);
  hullMap.colorSpace = THREE.SRGBColorSpace;
  hullMap.wrapS = THREE.RepeatWrapping;
  hullMap.wrapT = THREE.RepeatWrapping;

  // 4. Cab identification brass/enamel plate
  const [pCanvas, pCtx] = makeCanvas(512, 160);
  pCtx.fillStyle = '#182b30';
  pCtx.fillRect(0, 0, 512, 160);
  pCtx.strokeStyle = '#c59b5c';
  pCtx.lineWidth = 8;
  pCtx.strokeRect(8, 8, 496, 144);
  pCtx.fillStyle = '#f2e8d2';
  pCtx.font = 'bold 34px Georgia, serif';
  pCtx.textAlign = 'center';
  pCtx.fillText('LE CAFÉ DU RAIL', 256, 68);
  pCtx.fillStyle = '#dad916';
  pCtx.font = '600 22px monospace';
  pCtx.fillText('THIÈS · VOIE MÉTRIQUE · BB 1100', 256, 114);
  const cabPlateMap = new THREE.CanvasTexture(pCanvas);
  cabPlateMap.colorSpace = THREE.SRGBColorSpace;

  // 5. Trackside platform sign
  const [stCanvas, stCtx] = makeCanvas(512, 192);
  stCtx.fillStyle = '#152d33';
  stCtx.fillRect(0, 0, 512, 192);
  stCtx.strokeStyle = '#faf7f0';
  stCtx.lineWidth = 10;
  stCtx.strokeRect(10, 10, 492, 172);
  stCtx.fillStyle = '#faf7f0';
  stCtx.font = 'bold 54px Georgia, serif';
  stCtx.textAlign = 'center';
  stCtx.fillText('THIÈS', 256, 86);
  stCtx.fillStyle = '#dad916';
  stCtx.font = '600 24px monospace';
  stCtx.fillText('QUAI D’ESCALE · KM 70', 256, 138);
  const stationSignMap = new THREE.CanvasTexture(stCanvas);
  stationSignMap.colorSpace = THREE.SRGBColorSpace;

  return {
    ballastMap,
    ballastBump,
    sleeperMap,
    hullMap,
    cabPlateMap,
    stationSignMap,
    dispose: () => {
      ballastMap.dispose();
      ballastBump.dispose();
      sleeperMap.dispose();
      hullMap.dispose();
      cabPlateMap.dispose();
      stationSignMap.dispose();
    },
  };
}
