// ============================================================================
//  Asteroid generator: shape, strata, caves, ore veins, treasures, objects.
// ============================================================================
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Terrain, S, ISO } from './terrain.js';
import { Simplex, RNG, hash2 } from '../core/noise.js';
import { MATS, MAT, ORES, ORE, ORE_TABLE, ARTIFACTS, AST_NICKNAMES, BOSS_NAMES } from '../data.js';
import { clamp, smoothstep } from '../core/util.js';

const TIER_MAT = [0, MAT.regolith, MAT.stone, MAT.basalt, MAT.ironstone, MAT.obsidian, MAT.crystal, MAT.neutronium];

export function missionParams(level) {
  const isBoss = level % 5 === 0;
  const R = Math.min(42, 11.5 + level * 1.55) * (isBoss ? 1.12 : 1);
  const maxTier = level === 1 ? 1 : Math.min(7, 2 + Math.floor((level - 1) / 2));
  const time = Math.min(210, 72 + level * 4.5 + (isBoss ? 20 : 0));
  return { R, maxTier, time, isBoss };
}

export function pickType(level, rng) {
  if (level % 5 === 0) return 'boss';
  if (level <= 2) return 'standard';
  return rng.weighted([['standard', 4], ['golden', 1.2], ['icy', 1.3], ['hollow', 1.4], ['junk', 1.2], ['boom', 1.3], ['magma', level >= 5 ? 1.2 : 0]]);
}

export function asteroidName(level, type, rng) {
  if (type === 'boss') return rng.pick(BOSS_NAMES);
  return rng.pick(AST_NICKNAMES);
}

function srgbToLinear(c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function hexLin(hex) { return [srgbToLinear(((hex >> 16) & 255) / 255), srgbToLinear(((hex >> 8) & 255) / 255), srgbToLinear((hex & 255) / 255)]; }

export function generateAsteroid({ level, type, seed, luck = 0, owned = new Set(), scannerLvl = 0 }) {
  const rng = new RNG(seed);
  const nz = new Simplex(seed * 7 + 3);
  const P = missionParams(level);
  const R = P.R;
  const N = (Math.ceil((R * 2 * 1.22 + 6) / S) | 1) + 2;
  const terrain = new Terrain(N, nz);
  const D = terrain.D;

  // ---- outline function ----
  const dents = [];
  for (let i = 0; i < 4 + Math.floor(R / 6); i++) dents.push([rng.range(0, Math.PI * 2), rng.range(0.05, 0.2), rng.range(0.03, 0.08)]);
  const lumpy = type === 'boss' ? 0.07 : 0.13;
  const Rfn = (th) => {
    const c = Math.cos(th), s = Math.sin(th);
    let r = 1 + lumpy * nz.fbm2(c * 1.1 + 5, s * 1.1 + 5, 3) + 0.04 * nz.noise2(c * 3.3 + 1, s * 3.3 - 2);
    for (const [a, w, d] of dents) { let da = Math.abs(((th - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI); r -= d * Math.exp(-(da * da) / (w * w)); }
    return R * r;
  };
  const coreR = 1.8 + Math.min(1.0, level * 0.04);

  // ---- caves ----
  const caveAmount = type === 'hollow' ? 2.2 : level === 1 ? 0.4 : 1;
  const bubbles = [];
  const nb = Math.round((2 + R / 7) * caveAmount);
  for (let i = 0; i < nb; i++) {
    const a = rng.range(0, Math.PI * 2), rr = rng.range(0.32, 0.8) * R;
    bubbles.push([Math.cos(a) * rr, Math.sin(a) * rr, rng.range(1.2, 2.2 + R * 0.04) * (type === 'hollow' ? 1.3 : 1)]);
  }

  // ---- layers ----
  const tiers = [];
  for (let t = 1; t <= P.maxTier; t++) tiers.push(t);
  const layerMat = tiers.map((t) => {
    let m = TIER_MAT[t];
    if (type === 'icy' && (t === 1 || t === 2)) m = MAT.ice;
    if (type === 'magma' && (t === 3 || t === 4)) m = MAT.magma;
    if (type === 'junk' && t === 3) m = MAT.scrap;
    if (type === 'golden' && (t === 2 || t === 3)) m = MAT.goldstone;
    return m;
  });
  const weights = tiers.map((t, i) => (i === 0 ? 0.65 : 1));
  const wsum = weights.reduce((a, b) => a + b, 0);
  const bounds = []; let acc = 0;
  for (const w of weights) { acc += w / wsum; bounds.push(acc); }

  const N2 = N * N;
  const layerIdx = new Int8Array(N2).fill(-1);
  const cave = new Uint8Array(N2);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const k = j * N + i;
      const x = terrain.sx(i), y = terrain.sy(j);
      const r = Math.hypot(x, y);
      const th = Math.atan2(y, x);
      const edge = Rfn(th);
      let d = clamp((edge - r) / (S * 1.3) + 0.5, 0, 1);
      if (d <= 0) { D[k] = 0; continue; }
      // core cavity
      if (r < coreR + 0.6) d *= smoothstep(coreR, coreR + 0.6, r);
      // worm caves
      const u = r / edge;
      if (u > 0.3 && u < 0.86) {
        const w = Math.abs(nz.noise2(x * 0.075 + 30, y * 0.075 - 12));
        const wt = 0.045 * caveAmount * smoothstep(0.3, 0.45, u) * smoothstep(0.86, 0.72, u);
        if (w < wt) { d = Math.min(d, (w / wt) * 0.6); cave[k] = 1; }
      }
      for (const b of bubbles) {
        const db = Math.hypot(x - b[0], y - b[1]);
        const br = b[2] * (1 + 0.25 * nz.noise2(x * 0.4, y * 0.4));
        if (db < br) { d = Math.min(d, clamp((db / br - 0.75) * 2.0, 0, 1) * 0.9); cave[k] = 1; }
      }
      D[k] = d;
      // layer by normalized depth with warp
      let depth = 1 - u + 0.05 * nz.noise2(x * 0.12 + 3, y * 0.12 + 9) + 0.02 * nz.noise2(x * 0.5, y * 0.5);
      const coreFrac = coreR / edge;
      depth = clamp(depth / (1 - coreFrac * 1.4), 0, 0.9999);
      let li = 0; while (li < bounds.length - 1 && depth > bounds[li]) li++;
      layerIdx[k] = li;
      terrain.mat[k] = layerMat[li];
    }
  }

  // ---- ores (veins) ----
  const oreDensity = 0.085 + Math.min(0.03, level * 0.002) + (type === 'golden' ? 0.03 : 0);
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
    const k = j * N + i;
    if (D[k] < 0.9) continue;
    const x = terrain.sx(i), y = terrain.sy(j);
    const r = Math.hypot(x, y);
    if (r < coreR + 0.8) continue;
    const vein = nz.noise2(x * 0.16 + 100, y * 0.16 - 50);
    const p = vein > 0.42 ? 0.42 : vein > 0.25 ? oreDensity * 0.8 : oreDensity * 0.22;
    if (rng.next() > p) continue;
    const tier = Math.min(7, tiers[layerIdx[k]] || 1);
    let table = ORE_TABLE[tier];
    if (type === 'golden') table = table.map(([o, w]) => [o, o === 'gold' || o === 'platinum' ? w * 3 + 2 : w]);
    if (type === 'icy') table = table.map(([o, w]) => [o, o === 'diamond' || o === 'sapphire' ? w * 2 + 0.3 : w]);
    const luckT = table.map(([o, w]) => [o, w * (1 + luck * 0.2 * (ORES[ORE[o]].value > 50 ? 1 : 0))]);
    terrain.ore[k] = ORE[rng.weighted(luckT)];
  }

  // ---- per-sample colors / surface ----
  const tmpC = [0, 0, 0];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i;
    const m = terrain.mat[k] || MAT.regolith;
    const md = MATS[m];
    const base = hexLin(md.color);
    const x = terrain.sx(i), y = terrain.sy(j);
    const r = Math.hypot(x, y);
    const h = hash2(i * 3 + 7, j * 5 + 11);
    const lf = nz.noise2(x * 0.09 + 40, y * 0.09 + 40);
    const strata = 1 + 0.09 * Math.sin(r * 2.1 + nz.noise2(x * 0.2, y * 0.2) * 3.0);
    let v = (0.86 + h * 0.22) * (1 + lf * 0.14) * strata;
    tmpC[0] = base[0] * v; tmpC[1] = base[1] * v; tmpC[2] = base[2] * v;
    // warm/cool hue drift
    tmpC[0] *= 1 + lf * 0.05; tmpC[2] *= 1 - lf * 0.05;
    let glow = md.glow;
    if (m === MAT.magma) {
      const vein = Math.abs(nz.noise2(x * 0.35 + 9, y * 0.35 - 9));
      if (vein < 0.09) { tmpC[0] = 1.0; tmpC[1] = 0.32; tmpC[2] = 0.05; glow = 1.6 * (1 - vein / 0.09); }
      else glow = 0.0;
    } else if (m === MAT.crystal) {
      const vein = Math.abs(nz.noise2(x * 0.3 - 4, y * 0.3 + 4));
      glow = vein < 0.1 ? 0.9 : 0.15;
      if (vein < 0.1) { tmpC[0] *= 1.4; tmpC[1] *= 1.2; tmpC[2] *= 1.8; }
    } else if (m === MAT.neutronium) {
      glow = (Math.sin(x * 3 + y * 2) > 0.9 ? 0.8 : 0.15);
    } else if (m === MAT.ice) {
      tmpC[0] *= 0.95 + h * 0.1; tmpC[2] *= 1.05;
    }
    // mineral staining around ores
    let stain = null;
    for (let dj = -1; dj <= 1 && !stain; dj++) for (let di = -1; di <= 1; di++) {
      const kk = (j + dj) * N + (i + di);
      if (kk >= 0 && kk < N2 && terrain.ore[kk]) { stain = ORES[terrain.ore[kk]]; break; }
    }
    if (stain) {
      const sc = hexLin(stain.color);
      const t = terrain.ore[k] ? 0.45 : 0.18;
      tmpC[0] = tmpC[0] * (1 - t) + sc[0] * t * 0.6; tmpC[1] = tmpC[1] * (1 - t) + sc[1] * t * 0.6; tmpC[2] = tmpC[2] * (1 - t) + sc[2] * t * 0.6;
      if (stain.emissive > 0.1) glow = Math.max(glow, 0.12);
    }
    // dusty surface rim
    const edge = Rfn(Math.atan2(y, x));
    const surfT = smoothstep(edge - 1.6, edge, r);
    tmpC[0] = tmpC[0] * (1 + surfT * 0.15); tmpC[1] = tmpC[1] * (1 + surfT * 0.13); tmpC[2] = tmpC[2] * (1 + surfT * 0.1);
    terrain.col[k * 3] = tmpC[0]; terrain.col[k * 3 + 1] = tmpC[1]; terrain.col[k * 3 + 2] = tmpC[2];
    terrain.surf[k * 3] = md.rough; terrain.surf[k * 3 + 1] = md.metal; terrain.surf[k * 3 + 2] = glow;
  }

  // ---- special objects ----
  const objects = [];
  const taken = [];
  const free = (x, y, minD) => taken.every(([tx, ty]) => Math.hypot(tx - x, ty - y) > minD);
  function place(kind, rMin, rMax, data = {}, minD = 2.6) {
    for (let tries = 0; tries < 80; tries++) {
      const a = rng.range(0, Math.PI * 2);
      const edge = Rfn(a);
      const rr = rng.range(rMin, rMax) * edge;
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
      if (rr < coreR + 2) continue;
      const k = terrain.sampleIndexAt(x, y);
      if (k < 0 || D[k] < 0.95) continue;
      if (!free(x, y, minD)) continue;
      // keep the anchor area solid and ore-free
      const ci = Math.round(terrain.toI(x)), cj = Math.round(terrain.toJ(y));
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) terrain.ore[(cj + dj) * N + ci + di] = 0;
      taken.push([x, y]);
      const o = { kind, x, y, k, depth: 1 - rr / edge, ...data };
      objects.push(o);
      return o;
    }
    return null;
  }
  const big = R / 14;
  const cnt = (base, mult = 1) => Math.max(0, Math.round(base * big * mult + rng.range(-0.4, 0.6)));
  const junk = type === 'junk', boom = type === 'boom';
  for (let i = 0; i < cnt(1.2, junk ? 2.5 : 1); i++) place('chest', 0.25, 0.8, { tier: rng.int(1, 3) });
  // artifacts — favour ones not yet owned
  const nArt = Math.max(1, cnt(1.0, junk ? 2.5 : 1) + (level === 1 ? 1 : 0));
  const pool = ARTIFACTS.map((a) => [a, (owned.has(a.key) ? 0.25 : 1.5) / Math.pow(a.rarity, 1.25 - luck * 0.05) * (a.rarity >= 3 && level < 4 ? 0.2 : 1)]);
  for (let i = 0; i < nArt; i++) {
    const art = rng.weighted(pool);
    const deep = art.rarity >= 3;
    place('artifact', deep ? 0.15 : 0.3, deep ? 0.55 : 0.82, { art: art.key });
  }
  for (let i = 0; i < cnt(1.6, boom ? 4 : 1) + (level >= 2 ? 1 : 0); i++) place('tnt', 0.2, 0.85);
  for (let i = 0; i < cnt(1.2, boom ? 4 : 1); i++) place('gas', 0.25, 0.85);
  for (let i = 0; i < cnt(1.8); i++) place('fuel', 0.2, 0.9);
  for (let i = 0; i < cnt(1.0) + 1; i++) place('time', 0.2, 0.7);
  for (let i = 0; i < cnt(1.2); i++) place('mystery', 0.2, 0.85);
  for (let i = 0; i < cnt(1.2); i++) place('bombs', 0.25, 0.9);
  // Gobbler spawn points: inside caves
  const critterSpawns = [];
  if (level >= 2 || type === 'hollow') {
    for (const b of bubbles) if (rng.chance(type === 'hollow' ? 0.9 : 0.45)) critterSpawns.push({ x: b[0], y: b[1], golden: rng.chance(0.07 + luck * 0.03) });
  }
  // Boss face features
  let face = null;
  if (type === 'boss') {
    const a = Math.PI / 2 + rng.range(-0.4, 0.4);
    face = { angle: a, edge: Rfn(a) };
  }

  const name = asteroidName(level, type, rng);
  const designation = `${2026 + Math.floor(level / 12)}-${String.fromCharCode(65 + (seed % 26))}${String.fromCharCode(65 + ((seed >> 5) % 26))}${level}`;
  return { terrain, R, Rfn, coreR, objects, critterSpawns, face, name, designation, type, params: P, layerMat, rng, seed };
}

// Back-hemisphere 3D body so the asteroid reads as a real rock, not a disc.
export function buildDome(gen, material) {
  const { R, Rfn, rng, terrain } = gen;
  let geo = new THREE.SphereGeometry(1, Math.min(220, 80 + Math.round(R * 3)), Math.min(110, 40 + Math.round(R * 1.5)));
  geo.deleteAttribute('uv'); geo.deleteAttribute('normal');
  geo = mergeVertices(geo, 1e-4);
  const p = geo.attributes.position;
  const nz = terrain.noise;
  const craters = [];
  for (let i = 0; i < 18 + R; i++) craters.push([new THREE.Vector3(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 0.3)).normalize(), rng.range(0.04, 0.16)]);
  const zR = R * 0.6;
  const col = new Float32Array(p.count * 3), surf = new Float32Array(p.count * 3), dmg = new Float32Array(p.count);
  const v = new THREE.Vector3();
  const base = hexLin(MATS[gen.layerMat[0]].color);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    const th = Math.atan2(v.y, v.x);
    const rxy = Rfn(th) * 0.985;
    let bump = 0.035 * nz.noise3(v.x * 2.2, v.y * 2.2, v.z * 2.2) + 0.015 * nz.noise3(v.x * 6, v.y * 6, v.z * 6);
    let dark = 0;
    for (const [c, r] of craters) {
      const d = v.distanceTo(c) / r;
      if (d < 1) { bump -= (1 - d * d) * r * 0.3; dark += (1 - d) * 0.25; } else if (d < 1.35) bump += (1.35 - d) * r * 0.25;
    }
    let x = v.x * rxy * (1 + bump), y = v.y * rxy * (1 + bump), z = v.z * zR * (1 + bump * 2);
    if (z > -1.25) z = -1.25 - Math.max(0, -v.z) * 0.1;
    p.setXYZ(i, x, y, z);
    const h = 0.85 + 0.2 * nz.noise3(v.x * 4, v.y * 4, v.z * 4);
    const s = h * (1 - Math.min(0.5, dark)) * 0.9;
    col[i * 3] = base[0] * s; col[i * 3 + 1] = base[1] * s; col[i * 3 + 2] = base[2] * s;
    surf[i * 3] = 0.95; surf[i * 3 + 1] = 0; surf[i * 3 + 2] = 0;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aSurf', new THREE.BufferAttribute(surf, 3));
  geo.setAttribute('aDmg', new THREE.BufferAttribute(dmg, 1));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = false; mesh.receiveShadow = true;
  return mesh;
}

export { ISO };
