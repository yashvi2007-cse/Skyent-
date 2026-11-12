// Astronomical mathematical algorithms, WCS projection, and scientific image analysis

export interface StarSource {
  x: number;
  y: number;
  brightness: number;
  sigma: number;
  isCandidate?: boolean;
  candidateType?: string;
}

export function degToSexagesimalRA(deg: number): string {
  // 360 deg = 24 hours -> 1 hr = 15 deg
  let d = ((deg % 360) + 360) % 360;
  const hours = Math.floor(d / 15);
  const remMinutes = (d / 15 - hours) * 60;
  const minutes = Math.floor(remMinutes);
  const seconds = (remMinutes - minutes) * 60;
  return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${seconds.toFixed(2).padStart(5, '0')}s`;
}

export function degToSexagesimalDec(deg: number): string {
  const sign = deg >= 0 ? '+' : '-';
  const abs = Math.abs(deg);
  const degrees = Math.floor(abs);
  const remMinutes = (abs - degrees) * 60;
  const minutes = Math.floor(remMinutes);
  const seconds = (remMinutes - minutes) * 60;
  return `${sign}${String(degrees).padStart(2, '0')}° ${String(minutes).padStart(2, '0')}' ${seconds.toFixed(1).padStart(4, '0')}"`;
}

export function sexagesimalToDeg(raStr: string, decStr: string): { ra: number; dec: number } | null {
  try {
    // Match RA e.g. "05 12 44.2" or "05:12:44.2" or "05h 12m 44.2s"
    const raMatch = raStr.trim().match(/(\d+)[h:\s]+(\d+)[m:\s]+([\d.]+)/i);
    const decMatch = decStr.trim().match(/([+-]?\d+)[d:°\s]+(\d+)[':\s]+([\d.]+)/i);
    if (!raMatch || !decMatch) return null;

    const raH = parseFloat(raMatch[1]);
    const raM = parseFloat(raMatch[2]);
    const raS = parseFloat(raMatch[3]);
    const raDeg = (raH * 15) + (raM / 4) + (raS / 240);

    const decSign = decMatch[1].startsWith('-') ? -1 : 1;
    const decD = Math.abs(parseFloat(decMatch[1]));
    const decM = parseFloat(decMatch[2]);
    const decS = parseFloat(decMatch[3]);
    const decDeg = decSign * (decD + decM / 60 + decS / 3600);

    return { ra: raDeg, dec: decDeg };
  } catch {
    return null;
  }
}

// Great circle angular separation in arcseconds
export function angularSeparationArcsec(ra1Deg: number, dec1Deg: number, ra2Deg: number, dec2Deg: number): number {
  const d2r = Math.PI / 180;
  const r1 = ra1Deg * d2r;
  const d1 = dec1Deg * d2r;
  const r2 = ra2Deg * d2r;
  const d2 = dec2Deg * d2r;

  const cosD = Math.sin(d1) * Math.sin(d2) + Math.cos(d1) * Math.cos(d2) * Math.cos(r1 - r2);
  const angRad = Math.acos(Math.max(-1, Math.min(1, cosD)));
  return angRad * (180 / Math.PI) * 3600;
}

// Estimate distance of distant solar system body from apparent motion
// v_apparent (arcsec/day) ≈ 147.8 / sqrt(r_AU) for retrograde opposition or ~ 147.8 * (1/r - 1/r^2)
export function estimateDistanceFromProperMotion(arcsecPerDay: number): number {
  if (arcsecPerDay <= 0) return 9999;
  // Opposition reflex motion dominates for distant objects: mu ≈ 147.8 / r_AU (arcsec/day)
  const dist = 147.8 / Math.max(0.001, arcsecPerDay);
  return Math.min(1200, Math.max(10, Math.round(dist * 10) / 10));
}

// Astronomical Colormaps
export type ColormapName = 'inferno' | 'viridis' | 'greyscale' | 'inverted' | 'plasma' | 'coolwarm';

export function getColormapRGB(val: number, cmap: ColormapName): [number, number, number] {
  // val is 0.0 to 1.0
  const v = Math.max(0, Math.min(1, val));

  switch (cmap) {
    case 'greyscale': {
      const g = Math.floor(v * 255);
      return [g, g, g];
    }
    case 'inverted': {
      const g = Math.floor((1 - v) * 255);
      return [g, g, g];
    }
    case 'viridis': {
      // Approximation of Viridis
      const r = Math.floor(255 * (0.2 + 0.8 * Math.pow(v, 2.5)));
      const g = Math.floor(255 * (0.05 + 0.9 * Math.sin(v * Math.PI * 0.9)));
      const b = Math.floor(255 * (0.33 + 0.65 * (1 - Math.abs(v - 0.3))));
      return [r, g, b];
    }
    case 'plasma': {
      const r = Math.floor(255 * Math.sin(v * Math.PI * 0.5));
      const g = Math.floor(255 * Math.pow(v, 1.8));
      const b = Math.floor(255 * (1 - Math.pow(v - 0.5, 2) * 3));
      return [r, Math.max(0, g), Math.max(0, b)];
    }
    case 'coolwarm': {
      const r = Math.floor(255 * v);
      const b = Math.floor(255 * (1 - v));
      const g = Math.floor(255 * (0.3 + 0.7 * (1 - Math.abs(v - 0.5) * 2)));
      return [r, g, b];
    }
    case 'inferno':
    default: {
      // Realistic astronomical Inferno
      let r = 0, g = 0, b = 0;
      if (v < 0.25) {
        b = Math.floor(v * 4 * 160);
      } else if (v < 0.5) {
        const t = (v - 0.25) * 4;
        r = Math.floor(t * 180);
        b = Math.floor(160 + t * 40);
      } else if (v < 0.75) {
        const t = (v - 0.5) * 4;
        r = Math.floor(180 + t * 75);
        g = Math.floor(t * 140);
        b = Math.floor(200 * (1 - t * 0.7));
      } else {
        const t = (v - 0.75) * 4;
        r = 255;
        g = Math.floor(140 + t * 115);
        b = Math.floor(60 + t * 195);
      }
      return [r, g, b];
    }
  }
}

// Synthesize deterministic 512x512 image buffer for an astronomical field and epoch
export function generateAstronomicalImage(
  fieldId: string,
  epochIndex: number,
  canvas: HTMLCanvasElement,
  options?: {
    colormap?: ColormapName;
    stretch?: 'linear' | 'asinh' | 'log' | 'sqrt';
    contrast?: number;
    brightness?: number;
    highlightCandidateId?: string;
  }
) {
  const width = canvas.width || 512;
  const height = canvas.height || 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const imgData = ctx.createImageData(width, height);
  const data = imgData.data;

  const cmap = options?.colormap || 'inferno';
  const stretch = options?.stretch || 'asinh';
  const contrast = options?.contrast ?? 1.0;
  const bAdd = options?.brightness ?? 0.0;

  // Base background seed
  const bgLevel = 35;
  const noiseScale = 5;

  // Float buffer for scientific intensity
  const floatBuffer = new Float32Array(width * height);

  // 1. Add background Poisson/Gaussian noise
  for (let i = 0; i < width * height; i++) {
    const x = i % width;
    const y = Math.floor(i / width);
    // Deterministic pseudo-random noise based on coordinates
    const pseudoRandom = Math.sin(x * 12.9898 + y * 78.233 + epochIndex * 43.12) * 43758.5453;
    const n = (pseudoRandom - Math.floor(pseudoRandom)) * noiseScale;
    floatBuffer[i] = bgLevel + n;
  }

  // 2. Add fixed background reference stars (deterministic for this field)
  const starCount = 140;
  for (let s = 0; s < starCount; s++) {
    const seedX = Math.sin(s * 93.1 + 17.5) * 43758.5;
    const seedY = Math.cos(s * 67.3 + 29.1) * 43758.5;
    const seedB = Math.sin(s * 41.2 + 81.3) * 43758.5;

    const sx = Math.floor((seedX - Math.floor(seedX)) * (width - 40)) + 20;
    const sy = Math.floor((seedY - Math.floor(seedY)) * (height - 40)) + 20;
    const rawBrightness = Math.pow((seedB - Math.floor(seedB)), 3) * 200 + 40;
    const sigma = 1.6 + ((s % 5) * 0.25);

    // Render Gaussian PSF
    const radius = Math.ceil(sigma * 3.5);
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const px = sx + dx;
        const py = sy + dy;
        if (px >= 0 && px < width && py >= 0 && py < height) {
          const rSq = dx * dx + dy * dy;
          const val = rawBrightness * Math.exp(-rSq / (2 * sigma * sigma));
          floatBuffer[py * width + px] += val;
        }
      }
    }
  }

  // 3. Add Field-Specific Dynamic Objects (Moving Candidates, Variables)
  if (fieldId === 'field-px-09') {
    // Planet X Candidate: Moves across epochs!
    // Epoch 0: x=240, y=260
    // Epoch 1: x=275, y=228
    // Epoch 2: x=310, y=195
    const candPositions = [
      { x: 240, y: 260 },
      { x: 275, y: 228 },
      { x: 310, y: 195 }
    ];
    const cp = candPositions[Math.min(epochIndex, candPositions.length - 1)];
    const candBrightness = 120;
    const candSigma = 2.2;
    const radius = 9;

    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const px = cp.x + dx;
        const py = cp.y + dy;
        if (px >= 0 && px < width && py >= 0 && py < height) {
          const rSq = dx * dx + dy * dy;
          const val = candBrightness * Math.exp(-rSq / (2 * candSigma * candSigma));
          floatBuffer[py * width + px] += val;
        }
      }
    }

    // Variable Star at x=180, y=340 (changes brightness: 70 in e0, 160 in e1, 240 in e2)
    const varBrightness = [70, 160, 240][Math.min(epochIndex, 2)];
    const vs = { x: 180, y: 340 };
    for (let dy = -8; dy <= 8; dy++) {
      for (let dx = -8; dx <= 8; dx++) {
        const px = vs.x + dx;
        const py = vs.y + dy;
        if (px >= 0 && px < width && py >= 0 && py < height) {
          const rSq = dx * dx + dy * dy;
          floatBuffer[py * width + px] += varBrightness * Math.exp(-rSq / 8);
        }
      }
    }

    // Artifact in Epoch 1 only: elongated readout bleed at x=420, y=110
    if (epochIndex === 1) {
      for (let dy = -16; dy <= 16; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const px = 420 + dx;
          const py = 110 + dy;
          if (px >= 0 && px < width && py >= 0 && py < height) {
            floatBuffer[py * width + px] += 65 * Math.exp(-(dx * dx) / 2);
          }
        }
      }
    }
  } else if (fieldId === 'field-trappist-1') {
    // Central M-Dwarf at (256, 256)
    const baseFlux = epochIndex === 1 ? 265 : 290; // In-transit dip
    for (let dy = -14; dy <= 14; dy++) {
      for (let dx = -14; dx <= 14; dx++) {
        const px = 256 + dx;
        const py = 256 + dy;
        if (px >= 0 && px < width && py >= 0 && py < height) {
          const rSq = dx * dx + dy * dy;
          floatBuffer[py * width + px] += baseFlux * Math.exp(-rSq / 12);
        }
      }
    }
  } else if (fieldId === 'field-orion-m42') {
    // Nebular diffuse background
    for (let i = 0; i < width * height; i++) {
      const x = i % width;
      const y = Math.floor(i / width);
      const dist = Math.hypot(x - 256, y - 256);
      const neb = Math.max(0, (1 - dist / 300)) * 60 * (1 + 0.3 * Math.sin(x * 0.04) * Math.cos(y * 0.04));
      floatBuffer[i] += neb;
    }
    // Outbursting YSO at (210, 180): 60 in e0 vs 230 in e1
    const ysoFlux = epochIndex === 1 ? 230 : 60;
    for (let dy = -10; dy <= 10; dy++) {
      for (let dx = -10; dx <= 10; dx++) {
        const px = 210 + dx;
        const py = 180 + dy;
        if (px >= 0 && px < width && py >= 0 && py < height) {
          const rSq = dx * dx + dy * dy;
          floatBuffer[py * width + px] += ysoFlux * Math.exp(-rSq / 10);
        }
      }
    }
  }

  // 4. Stretch and render to RGBA
  const minVal = bgLevel - 2;
  const maxVal = 260;

  for (let i = 0; i < width * height; i++) {
    const raw = floatBuffer[i];
    let norm = (raw - minVal) / (maxVal - minVal);
    norm = Math.max(0, Math.min(2.5, norm));

    // Scientific Stretches
    let stretched = norm;
    if (stretch === 'asinh') {
      stretched = Math.asinh(norm * 4) / Math.asinh(4);
    } else if (stretch === 'log') {
      stretched = Math.log10(1 + norm * 9) / Math.log10(10);
    } else if (stretch === 'sqrt') {
      stretched = Math.sqrt(norm);
    }

    stretched = Math.max(0, Math.min(1, (stretched * contrast) + bAdd));
    const [r, g, b] = getColormapRGB(stretched, cmap);

    const idx = i * 4;
    data[idx] = r;
    data[idx + 1] = g;
    data[idx + 2] = b;
    data[idx + 3] = 255;
  }

  ctx.putImageData(imgData, 0, 0);
}

// Compute difference image (Epoch 2 - Epoch 1)
export function generateDifferenceImage(
  canvas: HTMLCanvasElement,
  fieldId: string,
  options?: {
    thresholdSigma?: number;
    colormap?: ColormapName;
  }
) {
  const width = canvas.width || 512;
  const height = canvas.height || 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const c1 = document.createElement('canvas');
  c1.width = width;
  c1.height = height;
  generateAstronomicalImage(fieldId, 0, c1, { stretch: 'linear', colormap: 'greyscale' });

  const c2 = document.createElement('canvas');
  c2.width = width;
  c2.height = height;
  generateAstronomicalImage(fieldId, 2, c2, { stretch: 'linear', colormap: 'greyscale' });

  const ctx1 = c1.getContext('2d')!;
  const ctx2 = c2.getContext('2d')!;
  const img1 = ctx1.getImageData(0, 0, width, height).data;
  const img2 = ctx2.getImageData(0, 0, width, height).data;

  const diffImg = ctx.createImageData(width, height);
  const data = diffImg.data;
  const cmap = options?.colormap || 'coolwarm';

  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    const val1 = img1[idx];
    const val2 = img2[idx];
    const delta = val2 - val1; // positive = brightened/new, negative = vanished/old

    // Normalize -128 to +128 into 0.0 to 1.0 (0.5 is neutral zero)
    const norm = 0.5 + (delta / 140);
    const [r, g, b] = getColormapRGB(norm, cmap);

    data[idx] = r;
    data[idx + 1] = g;
    data[idx + 2] = b;
    data[idx + 3] = 255;
  }

  ctx.putImageData(diffImg, 0, 0);
}

