// Procedural textures generated at load time (no image assets needed)
import * as THREE from 'three';
import { TileNoise, hash2 } from '../core/noise.js';

// RGBA detail texture for rock: R=albedo var, G=roughness var, B=crack mask, A=height
export function makeRockDetailTexture(size = 512) {
  const n = new TileNoise(1337);
  const data = new Uint8Array(size * size * 4);
  // craters (periodic placement)
  const craters = [];
  for (let i = 0; i < 26; i++) craters.push([hash2(i, 3), hash2(i, 9), 0.015 + hash2(i, 17) * 0.06]);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const base = n.fbm(u, v, 4, 5, 0.55);
      const fine = n.fbm(u + 0.37, v + 0.11, 32, 3, 0.5);
      const [f1, f2] = n.worley(u, v, 7);
      const [g1, g2] = n.worley(u + 0.5, v + 0.25, 19);
      const crack = Math.max(1 - Math.min(1, (f2 - f1) * 14), 0.7 * (1 - Math.min(1, (g2 - g1) * 18)));
      const crackMask = Math.pow(Math.max(0, crack), 3);
      let crater = 0;
      for (const c of craters) {
        let dx = Math.abs(u - c[0]); dx = Math.min(dx, 1 - dx);
        let dy = Math.abs(v - c[1]); dy = Math.min(dy, 1 - dy);
        const d = Math.hypot(dx, dy) / c[2];
        if (d < 1.4) {
          if (d < 1) crater -= (1 - d * d) * 0.6;
          crater += Math.exp(-Math.pow((d - 1) * 5, 2)) * 0.35;
        }
      }
      const speck = hash2(x * 7 + 3, y * 13 + 1) > 0.985 ? 1 : 0;
      const alb = 0.5 + base * 0.35 + fine * 0.18 - crackMask * 0.25 + speck * 0.18 + crater * 0.08;
      const rough = 0.5 + fine * 0.3 - speck * 0.3;
      const h = 0.5 + base * 0.25 + fine * 0.12 - crackMask * 0.22 + crater * 0.25;
      const i4 = (y * size + x) * 4;
      data[i4] = Math.max(0, Math.min(255, alb * 255));
      data[i4 + 1] = Math.max(0, Math.min(255, rough * 255));
      data[i4 + 2] = Math.max(0, Math.min(255, crackMask * 255));
      data[i4 + 3] = Math.max(0, Math.min(255, h * 255));
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.needsUpdate = true;
  return t;
}

const cache = new Map();
function cached(key, fn) { if (!cache.has(key)) cache.set(key, fn()); return cache.get(key); }

export const Tex = {
  label: (text, bg = '#c22', fg = '#fff', w = 256, h = 128, font = 'bold 84px Impact, Arial Black, sans-serif') => cached('label:' + text + bg + fg + w + h, () => canvasTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // grime
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`; g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 2 + Math.random() * 6); }
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 6; g.strokeText(text, w / 2, h / 2 + 4);
    g.fillText(text, w / 2, h / 2 + 4);
  })),
  stripes: () => cached('stripes', () => canvasTex(128, 128, (g) => {
    g.fillStyle = '#f5c400'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#151515';
    for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 16 + 128, 128); g.lineTo(i * 32 + 128, 128); g.closePath(); g.fill(); }
    for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(80,60,40,${Math.random() * 0.15})`; g.fillRect(Math.random() * 128, Math.random() * 128, 3, 3); }
  }, { repeat: true })),
  solar: () => cached('solar', () => canvasTex(256, 256, (g) => {
    const grd = g.createLinearGradient(0, 0, 256, 256); grd.addColorStop(0, '#0d2a6b'); grd.addColorStop(0.5, '#1b47a8'); grd.addColorStop(1, '#0b1f52');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#b9c7e6'; g.lineWidth = 3;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 256); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(256, i * 32); g.stroke(); }
    g.strokeStyle = 'rgba(160,190,255,0.25)'; g.lineWidth = 1;
    for (let i = 0; i < 64; i++) { g.beginPath(); g.moveTo(i * 4, 0); g.lineTo(i * 4, 256); g.stroke(); }
  })),
  foil: () => cached('foil', () => canvasTex(256, 256, (g) => {
    g.fillStyle = '#c89b2c'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 140; i++) {
      const x = Math.random() * 256, y = Math.random() * 256, r = 10 + Math.random() * 40;
      const gr = g.createLinearGradient(x - r, y - r, x + r, y + r);
      const l = Math.random();
      gr.addColorStop(0, `rgba(255,230,140,${0.4 * l})`); gr.addColorStop(1, `rgba(90,60,10,${0.4 * (1 - l)})`);
      g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r * 0.7); g.lineTo(x - r * 0.8, y); g.fill();
    }
  })),
  wood: () => cached('wood', () => canvasTex(256, 256, (g) => {
    g.fillStyle = '#7a4a25'; g.fillRect(0, 0, 256, 256);
    for (let p = 0; p < 4; p++) {
      const y0 = p * 64;
      g.fillStyle = ['#8a5530', '#6e4020', '#80502a', '#744523'][p]; g.fillRect(0, y0, 256, 62);
      for (let i = 0; i < 30; i++) {
        g.strokeStyle = `rgba(40,20,5,${0.1 + Math.random() * 0.2})`; g.lineWidth = 1 + Math.random() * 2;
        g.beginPath(); const yy = y0 + Math.random() * 62; g.moveTo(0, yy);
        for (let x = 0; x <= 256; x += 16) g.lineTo(x, yy + Math.sin(x * 0.03 + i) * 3);
        g.stroke();
      }
      g.fillStyle = 'rgba(20,10,0,0.7)'; g.fillRect(0, y0 + 62, 256, 2);
      // knots
      if (Math.random() < 0.8) { const kx = Math.random() * 256, ky = y0 + 15 + Math.random() * 30; g.strokeStyle = 'rgba(40,20,5,0.6)'; for (let r = 2; r < 12; r += 3) { g.beginPath(); g.ellipse(kx, ky, r * 1.8, r, 0, 0, 7); g.stroke(); } }
    }
  }, { repeat: true })),
  question: () => cached('question', () => canvasTex(256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 10, 128, 128, 180); grd.addColorStop(0, '#ffe36e'); grd.addColorStop(1, '#ff8a00');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#7a3a00'; g.lineWidth = 14; g.strokeRect(7, 7, 242, 242);
    g.font = 'bold 190px Arial Black, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#7a3a00'; g.fillText('?', 134, 142); g.fillStyle = '#fff'; g.fillText('?', 128, 134);
  })),
  bandage: () => cached('bandage', () => canvasTex(256, 96, (g) => {
    g.fillStyle = '#e9b38f'; g.beginPath(); g.roundRect(2, 2, 252, 92, 46); g.fill();
    g.fillStyle = '#f6d7c0'; g.fillRect(88, 14, 80, 68);
    g.fillStyle = 'rgba(150,90,60,0.5)';
    for (let x = 20; x < 240; x += 14) for (let y = 18; y < 86; y += 14) { if (x > 84 && x < 172) continue; g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill(); }
  })),
  screen: (color = '#39ff9c') => cached('screen' + color, () => canvasTex(128, 96, (g) => {
    g.fillStyle = '#031b10'; g.fillRect(0, 0, 128, 96);
    g.strokeStyle = color; g.lineWidth = 2; g.beginPath();
    for (let x = 0; x < 128; x++) g.lineTo(x, 48 + Math.sin(x * 0.2) * 18 * Math.sin(x * 0.03));
    g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = 0; y < 96; y += 3) g.fillRect(0, y, 128, 1);
  })),
  newspaper: () => cached('news', () => canvasTex(256, 256, (g) => {
    g.fillStyle = '#efe7d2'; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#222'; for (let y = 20; y < 250; y += 9) g.fillRect(10 + Math.random() * 4, y, 100 + Math.random() * 130, 4);
  })),
  glow: () => cached('glow', () => canvasTex(128, 128, (g) => {
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.25, 'rgba(255,255,255,0.55)'); grd.addColorStop(0.6, 'rgba(255,255,255,0.12)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  })),
  ring: () => cached('ring', () => canvasTex(256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 60, 128, 128, 128);
    grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.75, 'rgba(255,255,255,0.9)'); grd.addColorStop(0.85, 'rgba(255,255,255,0.5)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  })),
  flareHex: () => cached('hex', () => canvasTex(128, 128, (g) => {
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath();
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.lineTo(64 + Math.cos(a) * 58, 64 + Math.sin(a) * 58); }
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.stroke();
  })),
  star4: () => cached('star4', () => canvasTex(128, 128, (g) => {
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64); grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.15, 'rgba(255,255,255,0.4)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    g.globalCompositeOperation = 'lighter';
    for (const [w, h] of [[128, 6], [6, 128]]) {
      const lg = g.createRadialGradient(64, 64, 0, 64, 64, 64); lg.addColorStop(0, 'rgba(255,255,255,0.9)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = lg; g.fillRect(64 - w / 2, 64 - h / 2, w, h);
    }
  })),
  smoke: () => cached('smoke', () => canvasTex(128, 128, (g) => {
    for (let i = 0; i < 18; i++) {
      const x = 64 + (Math.random() - 0.5) * 50, y = 64 + (Math.random() - 0.5) * 50, r = 18 + Math.random() * 26;
      const grd = g.createRadialGradient(x, y, 0, x, y, r); grd.addColorStop(0, 'rgba(255,255,255,0.22)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    }
  })),
  fabric: (c1 = '#e8e3d9', c2 = '#cfc8bb') => cached('fabric' + c1, () => canvasTex(64, 64, (g) => {
    g.fillStyle = c1; g.fillRect(0, 0, 64, 64); g.fillStyle = c2;
    for (let y = 0; y < 64; y += 4) for (let x = (y / 4) % 2 * 2; x < 64; x += 4) g.fillRect(x, y, 2, 2);
  }, { repeat: true })),
  sockStripes: () => cached('sockstripes', () => canvasTex(64, 128, (g) => {
    const cols = ['#ff4d6d', '#ffffff', '#3a86ff', '#ffffff'];
    for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % 4]; g.fillRect(0, i * 16, 64, 16); }
  }, { repeat: true })),
  pizza: () => cached('pizza', () => canvasTex(256, 256, (g) => {
    g.fillStyle = '#f2b636'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,${200 + Math.random() * 55},${80 + Math.random() * 60},0.6)`; g.beginPath(); g.arc(Math.random() * 256, Math.random() * 256, 6 + Math.random() * 18, 0, 7); g.fill(); }
    for (let i = 0; i < 10; i++) { g.fillStyle = '#b3242a'; g.beginPath(); const x = Math.random() * 256, y = Math.random() * 256; g.arc(x, y, 18, 0, 7); g.fill(); g.fillStyle = 'rgba(80,10,10,0.5)'; g.beginPath(); g.arc(x + 4, y + 4, 6, 0, 7); g.fill(); }
    for (let i = 0; i < 8; i++) { g.fillStyle = '#ffe14d'; g.fillRect(Math.random() * 240, Math.random() * 240, 14, 10); }
  })),
  cassette: () => cached('cassette', () => canvasTex(256, 160, (g) => {
    g.fillStyle = '#f4efe2'; g.fillRect(0, 0, 256, 160);
    const grd = g.createLinearGradient(0, 0, 256, 0); grd.addColorStop(0, '#ff5fa2'); grd.addColorStop(0.5, '#ffb347'); grd.addColorStop(1, '#5fd3ff');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 40);
    g.fillStyle = '#222'; g.font = 'bold 26px Arial'; g.fillText('COSMIC MIX \'87', 20, 76);
    g.font = 'italic 18px Arial'; g.fillText('side A: bangers', 20, 104);
    g.fillStyle = '#333'; g.fillRect(60, 116, 136, 34);
  })),
};

// Equirect noise "color variation" textures for jelly translucency etc are done in shaders.

export function disposeTextures() { for (const t of cache.values()) t.dispose(); cache.clear(); }
