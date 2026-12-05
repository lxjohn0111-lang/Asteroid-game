// ============================================================================
//  Destructible asteroid terrain: density grid -> extruded marching squares
//  mesh (chunked), smooth digging, circle collision, raycasts, fragmentation.
// ============================================================================
import * as THREE from 'three';
import { MATS } from '../data.js';

export const ISO = 0.5;
export const S = 0.5;      // sample spacing (world units)
export const ZF = 1.0;     // front face z
export const ZB = -1.0;    // back of slab
const CH = 16;             // cells per chunk side
const RING_Z = [0, -0.38, -1.05, -2.15]; // offsets from front (ring 0 = front + bump)
const RING_AO = [1.0, 0.72, 0.5, 0.34];

export class Terrain {
  constructor(N, simplex) {
    this.N = N;
    this.ox = -(N - 1) * S / 2;
    this.oy = -(N - 1) * S / 2;
    const n2 = N * N;
    this.D = new Float32Array(n2);
    this.D0 = null;
    this.mat = new Uint8Array(n2);
    this.ore = new Uint8Array(n2);
    this.flag = new Uint8Array(n2); // bit1 = object anchor
    this.col = new Float32Array(n2 * 3);
    this.surf = new Float32Array(n2 * 3);
    this.capH = new Float32Array(n2);
    this.capN = new Float32Array(n2 * 2);
    this.noise = simplex;
    this.NC = Math.ceil((N - 1) / CH);
    this.chunks = [];
    this.dirty = new Set();
    this.group = new THREE.Group();
    this.scratchCap = 0;
    this._ensureScratch(24000);
    this.solidCount = 0;
    this.solidInitial = 1;
    this.segs = new Float32Array(64 * 6);
    this.segCount = 0;
  }

  idx(i, j) { return j * this.N + i; }
  sx(i) { return this.ox + i * S; }
  sy(j) { return this.oy + j * S; }
  toI(x) { return (x - this.ox) / S; }
  toJ(y) { return (y - this.oy) / S; }

  // ---------------------------------------------------------------- setup ----
  finalizeGeneration(material, backMaterial) {
    const N = this.N;
    this.D0 = this.D.slice();
    // per-sample cap height + normal
    const nz = this.noise;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = j * N + i;
      const x = this.sx(i), y = this.sy(j);
      const h = this._capBump(x, y);
      this.capH[k] = h;
      const e = 0.12;
      const hx = (this._capBump(x + e, y) - this._capBump(x - e, y)) / (2 * e);
      const hy = (this._capBump(x, y + e) - this._capBump(x, y - e)) / (2 * e);
      this.capN[k * 2] = -hx; this.capN[k * 2 + 1] = -hy;
    }
    void nz;
    let c = 0;
    for (let k = 0; k < N * N; k++) if (this.D[k] >= ISO) c++;
    this.solidCount = c; this.solidInitial = Math.max(1, c);
    this.material = material;
    // chunks
    for (let cy = 0; cy < this.NC; cy++) for (let cx = 0; cx < this.NC; cx++) {
      const geo = new THREE.BufferGeometry();
      const mesh = new THREE.Mesh(geo, material);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      const cxw = this.ox + (cx * CH + CH / 2) * S, cyw = this.oy + (cy * CH + CH / 2) * S;
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(cxw, cyw, 0), CH * S * 0.75 + 1.6);
      const ch = { cx, cy, mesh, geo, cap: 0 };
      this.chunks.push(ch);
      this.group.add(mesh);
      this._buildChunk(ch);
    }
    // back wall: cap of the original shape at the slab back
    const n = this._meshRange(this.D0, 0, N - 1, 0, N - 1, ZB + 0.02, false, 0.42, true);
    const bg = this._scratchToGeometry(n);
    this.backMesh = new THREE.Mesh(bg, backMaterial || material);
    this.backMesh.receiveShadow = true;
    this.group.add(this.backMesh);
  }

  _capBump(x, y) {
    const n = this.noise;
    return 0.13 * n.noise2(x * 0.33 + 11.3, y * 0.33 - 4.1) + 0.05 * n.noise2(x * 1.2 - 2.0, y * 1.2 + 7.0);
  }

  _ensureScratch(nv) {
    if (nv <= this.scratchCap) return;
    const cap = Math.ceil(nv * 1.5);
    this.scratchCap = cap;
    this.sPos = new Float32Array(cap * 3);
    this.sNor = new Float32Array(cap * 3);
    this.sCol = new Float32Array(cap * 3);
    this.sSurf = new Float32Array(cap * 3);
    this.sDmg = new Float32Array(cap);
  }

  _scratchToGeometry(n) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.sPos.slice(0, n * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(this.sNor.slice(0, n * 3), 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.sCol.slice(0, n * 3), 3));
    g.setAttribute('aSurf', new THREE.BufferAttribute(this.sSurf.slice(0, n * 3), 3));
    g.setAttribute('aDmg', new THREE.BufferAttribute(this.sDmg.slice(0, n), 1));
    g.computeBoundingSphere();
    return g;
  }

  // --------------------------------------------------------------- meshing ---
  _buildChunk(ch) {
    const N = this.N;
    const i0 = ch.cx * CH, j0 = ch.cy * CH;
    const i1 = Math.min(i0 + CH, N - 1), j1 = Math.min(j0 + CH, N - 1);
    const n = this._meshRange(this.D, i0, i1, j0, j1, ZF, true, 1.0, false);
    const geo = ch.geo;
    if (n === 0) { ch.mesh.visible = false; geo.setDrawRange(0, 0); return; }
    ch.mesh.visible = true;
    if (n > ch.cap) {
      const cap = Math.ceil(n * 1.3) + 64;
      ch.cap = cap;
      const mk = (src, size) => { const a = new Float32Array(cap * size); a.set(src.subarray(0, n * size)); const at = new THREE.BufferAttribute(a, size); at.setUsage(THREE.DynamicDrawUsage); return at; };
      geo.setAttribute('position', mk(this.sPos, 3));
      geo.setAttribute('normal', mk(this.sNor, 3));
      geo.setAttribute('color', mk(this.sCol, 3));
      geo.setAttribute('aSurf', mk(this.sSurf, 3));
      geo.setAttribute('aDmg', mk(this.sDmg, 1));
    } else {
      const up = (name, src, size) => { const at = geo.getAttribute(name); at.array.set(src.subarray(0, n * size)); at.clearUpdateRanges(); at.addUpdateRange(0, n * size); at.needsUpdate = true; };
      up('position', this.sPos, 3); up('normal', this.sNor, 3); up('color', this.sCol, 3); up('aSurf', this.sSurf, 3); up('aDmg', this.sDmg, 1);
    }
    geo.setDrawRange(0, n);
  }

  // Builds geometry for cells [i0,i1) x [j0,j1) from density array D into scratch.
  _meshRange(D, i0, i1, j0, j1, zFront, walls, shade, isBack, fragMask = null) {
    const N = this.N;
    const estimate = (i1 - i0) * (j1 - j0) * 8 + 2048;
    this._ensureScratch(estimate);
    let v = 0;
    let P = this.sPos, NO = this.sNor, C = this.sCol, SU = this.sSurf, DM = this.sDmg;
    const col = this.col, surf = this.surf, capH = this.capH, capN = this.capN;
    const self = this;
    const D0 = this.D0 || D;

    const ensure = (more) => {
      if (v + more > self.scratchCap) {
        const oP = self.sPos, oN = self.sNor, oC = self.sCol, oS = self.sSurf, oD = self.sDmg;
        self.scratchCap = 0; self._ensureScratch((v + more) * 2);
        self.sPos.set(oP.subarray(0, v * 3)); self.sNor.set(oN.subarray(0, v * 3)); self.sCol.set(oC.subarray(0, v * 3)); self.sSurf.set(oS.subarray(0, v * 3)); self.sDmg.set(oD.subarray(0, v));
        P = self.sPos; NO = self.sNor; C = self.sCol; SU = self.sSurf; DM = self.sDmg;
      }
    };
    // push vertex using attributes of sample k
    function pv(x, y, z, nx, ny, nz, k, ao) {
      const o = v * 3;
      P[o] = x; P[o + 1] = y; P[o + 2] = z;
      NO[o] = nx; NO[o + 1] = ny; NO[o + 2] = nz;
      const s = shade * ao;
      C[o] = col[k * 3] * s; C[o + 1] = col[k * 3 + 1] * s; C[o + 2] = col[k * 3 + 2] * s;
      SU[o] = surf[k * 3]; SU[o + 1] = surf[k * 3 + 1]; SU[o + 2] = surf[k * 3 + 2] * (isBack ? 0.3 : 1);
      const d = D[k];
      DM[v] = isBack ? 0 : (D0[k] > 0.95 ? Math.min(1, Math.max(0, (1 - d) * 2.0)) : 0);
      v++;
    }
    const zf = zFront;
    // cap vertex at sample k
    function capV(k, x, y) {
      const h = isBack ? capH[k] * 0.6 : capH[k];
      let nx = capN[k * 2], ny = capN[k * 2 + 1];
      const l = 1 / Math.sqrt(nx * nx + ny * ny + 1);
      pv(x, y, zf + h, nx * l, ny * l, l, k, 1);
    }
    // cap vertex at edge point (boundary) with rounded normal
    function edgeV(k, x, y, gx, gy) {
      const h = isBack ? self._capBump(x, y) * 0.6 : self._capBump(x, y);
      let nx = gx * 0.75, ny = gy * 0.75, nz = 1;
      const l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      pv(x, y, zf + h, nx * l, ny * l, nz * l, k, 0.92);
    }

    const ex = [0, 0, 0, 0], ey = [0, 0, 0, 0], ek = [0, 0, 0, 0];
    const gxo = [0, 0, 0, 0], gyo = [0, 0, 0, 0];
    const polyX = [], polyY = [], polyT = [], polyK = [];

    // ---- helpers bound to this cell (closures over ex/ey) ----
    function pvPoly(t) {
      if (polyT[t] < 0) capV(polyK[t], polyX[t], polyY[t]);
      else edgeV(polyK[t], polyX[t], polyY[t], gxo[polyT[t]], gyo[polyT[t]]);
    }
    function edgeTri(kc, cx, cy, ea, eb) {
      ensure(4);
      capV(kc, cx, cy);
      edgeV(ek[ea], ex[ea], ey[ea], gxo[ea], gyo[ea]);
      edgeV(ek[eb], ex[eb], ey[eb], gxo[eb], gyo[eb]);
      // ensure CCW: check signed area
      const o = (v - 3) * 3;
      const ax = P[o], ay = P[o + 1], bx = P[o + 3], by = P[o + 4], qx = P[o + 6], qy = P[o + 7];
      if ((bx - ax) * (qy - ay) - (by - ay) * (qx - ax) < 0) swapLast();
    }
    // wall from edge a to edge b; outward normal points toward corner (cx,cy) if !away else away from it
    function wall(a, b, cx, cy, away) {
      const mx = (ex[a] + ex[b]) * 0.5, my = (ey[a] + ey[b]) * 0.5;
      let nx = cx - mx, ny = cy - my;
      if (away) { nx = -nx; ny = -ny; }
      emitWall(a, b, nx, ny);
    }
    function wallAway(a, b, scx, scy) {
      const mx = (ex[a] + ex[b]) * 0.5, my = (ey[a] + ey[b]) * 0.5;
      emitWall(a, b, mx - scx, my - scy);
    }
    function emitWall(a, b, hx, hy) {
      let ax = ex[a], ay = ey[a], bx = ex[b], by = ey[b];
      let ka = ek[a], kb = ek[b];
      let gax = gxo[a], gay = gyo[a], gbx = gxo[b], gby = gyo[b];
      // left perpendicular of (b-a)
      const lpx = -(by - ay), lpy = bx - ax;
      if (lpx * hx + lpy * hy < 0) { // swap so that left perp == outward
        let t = ax; ax = bx; bx = t; t = ay; ay = by; by = t; t = ka; ka = kb; kb = t;
        t = gax; gax = gbx; gbx = t; t = gay; gay = gby; gby = t;
      }
      ensure(RING_Z.length * 6 + 6);
      const za0 = zf + self._capBump(ax, ay), zb0 = zf + self._capBump(bx, by);
      for (let r = 0; r < RING_Z.length - 1; r++) {
        const zaA = r === 0 ? za0 : zf + RING_Z[r], zbA = r === 0 ? zb0 : zf + RING_Z[r];
        const zaB = zf + RING_Z[r + 1], zbB = zf + RING_Z[r + 1];
        const wa0 = self._wallDisp(ax, ay, zaA, r), wb0 = self._wallDisp(bx, by, zbA, r);
        const wa1 = self._wallDisp(ax, ay, zaB, r + 1), wb1 = self._wallDisp(bx, by, zbB, r + 1);
        const nz0 = r === 0 ? 0.85 : 0.08, nz1 = 0.0;
        const na0 = norm3(gax, gay, nz0), nb0 = norm3(gbx, gby, nz0), na1 = norm3(gax, gay, nz1), nb1 = norm3(gbx, gby, nz1);
        const ao0 = RING_AO[r], ao1 = RING_AO[r + 1];
        // A0 B0 B1 / A0 B1 A1
        pv(ax + gax * wa0, ay + gay * wa0, zaA, na0[0], na0[1], na0[2], ka, ao0);
        pv(bx + gbx * wb0, by + gby * wb0, zbA, nb0[0], nb0[1], nb0[2], kb, ao0);
        pv(bx + gbx * wb1, by + gby * wb1, zbB, nb1[0], nb1[1], nb1[2], kb, ao1);
        pv(ax + gax * wa0, ay + gay * wa0, zaA, na0[0], na0[1], na0[2], ka, ao0);
        pv(bx + gbx * wb1, by + gby * wb1, zbB, nb1[0], nb1[1], nb1[2], kb, ao1);
        pv(ax + gax * wa1, ay + gay * wa1, zaB, na1[0], na1[1], na1[2], ka, ao1);
      }
    }

    for (let j = j0; j < j1; j++) {
      for (let i = i0; i < i1; i++) {
        const k0 = j * N + i, k1 = k0 + 1, k2 = k0 + N + 1, k3 = k0 + N;
        let d0 = D[k0], d1 = D[k1], d2 = D[k2], d3 = D[k3];
        if (fragMask) { const f = fragMask.id; const m = fragMask.arr; if (m[k0] !== f) d0 = 0; if (m[k1] !== f) d1 = 0; if (m[k2] !== f) d2 = 0; if (m[k3] !== f) d3 = 0; }
        const s0 = d0 >= ISO, s1 = d1 >= ISO, s2 = d2 >= ISO, s3 = d3 >= ISO;
        const cs = (s0 ? 1 : 0) | (s1 ? 2 : 0) | (s2 ? 4 : 0) | (s3 ? 8 : 0);
        if (cs === 0) continue;
        const x0 = this.ox + i * S, y0 = this.oy + j * S, x1 = x0 + S, y1 = y0 + S;
        ensure(64);
        if (cs === 15) {
          capV(k0, x0, y0); capV(k1, x1, y0); capV(k2, x1, y1);
          capV(k0, x0, y0); capV(k2, x1, y1); capV(k3, x0, y1);
          continue;
        }
        // edge crossings
        if (s0 !== s1) { const t = (ISO - d0) / (d1 - d0); ex[0] = x0 + t * S; ey[0] = y0; ek[0] = s0 ? k0 : k1; }
        if (s1 !== s2) { const t = (ISO - d1) / (d2 - d1); ex[1] = x1; ey[1] = y0 + t * S; ek[1] = s1 ? k1 : k2; }
        if (s2 !== s3) { const t = (ISO - d2) / (d3 - d2); ex[2] = x1 - t * S; ey[2] = y1; ek[2] = s2 ? k2 : k3; }
        if (s3 !== s0) { const t = (ISO - d3) / (d0 - d3); ex[3] = x0; ey[3] = y1 - t * S; ek[3] = s3 ? k3 : k0; }
        // outward smooth normals at edge points
        for (let e = 0; e < 4; e++) {
          const crossed = e === 0 ? s0 !== s1 : e === 1 ? s1 !== s2 : e === 2 ? s2 !== s3 : s3 !== s0;
          if (!crossed) continue;
          this._smoothGrad(D, ex[e], ey[e], gxo, gyo, e, fragMask);
        }
        const center = (d0 + d1 + d2 + d3) * 0.25;
        const saddle = cs === 5 || cs === 10;
        // ---- cap polygons ----
        if (saddle && center < ISO) {
          if (cs === 5) {
            edgeTri(k0, x0, y0, 0, 3);
            edgeTri(k2, x1, y1, 2, 1);
          } else {
            edgeTri(k1, x1, y0, 1, 0);
            edgeTri(k3, x0, y1, 3, 2);
          }
        } else {
          polyX.length = 0; polyY.length = 0; polyT.length = 0; polyK.length = 0;
          if (s0) { polyX.push(x0); polyY.push(y0); polyT.push(-1); polyK.push(k0); }
          if (s0 !== s1) { polyX.push(ex[0]); polyY.push(ey[0]); polyT.push(0); polyK.push(ek[0]); }
          if (s1) { polyX.push(x1); polyY.push(y0); polyT.push(-1); polyK.push(k1); }
          if (s1 !== s2) { polyX.push(ex[1]); polyY.push(ey[1]); polyT.push(1); polyK.push(ek[1]); }
          if (s2) { polyX.push(x1); polyY.push(y1); polyT.push(-1); polyK.push(k2); }
          if (s2 !== s3) { polyX.push(ex[2]); polyY.push(ey[2]); polyT.push(2); polyK.push(ek[2]); }
          if (s3) { polyX.push(x0); polyY.push(y1); polyT.push(-1); polyK.push(k3); }
          if (s3 !== s0) { polyX.push(ex[3]); polyY.push(ey[3]); polyT.push(3); polyK.push(ek[3]); }
          const pn = polyX.length;
          ensure(pn * 3 + 8);
          for (let t = 1; t < pn - 1; t++) {
            pvPoly(0); pvPoly(t); pvPoly(t + 1);
          }
        }
        if (!walls) continue;
        // ---- walls ----
        if (cs === 5) {
          if (center >= ISO) { wall(0, 1, x1, y0); wall(2, 3, x0, y1); } else { wall(0, 3, x0, y0, true); wall(2, 1, x1, y1, true); }
        } else if (cs === 10) {
          if (center >= ISO) { wall(1, 2, x1, y1); wall(3, 0, x0, y0); } else { wall(1, 0, x1, y0, true); wall(3, 2, x0, y1, true); }
        } else {
          // the single crossing pair
          let a = -1, b = -1;
          for (let e = 0; e < 4; e++) {
            const crossed = e === 0 ? s0 !== s1 : e === 1 ? s1 !== s2 : e === 2 ? s2 !== s3 : s3 !== s0;
            if (crossed) { if (a < 0) a = e; else b = e; }
          }
          // solid centroid
          let scx = 0, scy = 0, sc = 0;
          if (s0) { scx += x0; scy += y0; sc++; } if (s1) { scx += x1; scy += y0; sc++; }
          if (s2) { scx += x1; scy += y1; sc++; } if (s3) { scx += x0; scy += y1; sc++; }
          wallAway(a, b, scx / sc, scy / sc);
        }

      }
    }
    function norm3(x, y, z) { const l = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); return [x * l, y * l, z * l]; }
    function swapLast() {
      // swap vertices v-1 and v-2
      const a = (v - 2), b = (v - 1);
      for (const [arr, sz] of [[P, 3], [NO, 3], [C, 3], [SU, 3], [DM, 1]]) {
        for (let q = 0; q < sz; q++) { const t = arr[a * sz + q]; arr[a * sz + q] = arr[b * sz + q]; arr[b * sz + q] = t; }
      }
    }
    return v;
  }

  // outward (pointing to empty) smooth gradient at point (continuous across cells)
  _smoothGrad(D, x, y, gxo, gyo, e, fragMask) {
    const N = this.N;
    const fi = (x - this.ox) / S, fj = (y - this.oy) / S;
    let i = Math.floor(fi), j = Math.floor(fj);
    if (i >= N - 1) i = N - 2; if (j >= N - 1) j = N - 2; if (i < 0) i = 0; if (j < 0) j = 0;
    const tx = fi - i, ty = fj - j;
    const g = (ii, jj, out) => {
      const a = Math.min(N - 1, ii + 1), b = Math.max(0, ii - 1), c = Math.min(N - 1, jj + 1), d = Math.max(0, jj - 1);
      let r = D[jj * N + a], l = D[jj * N + b], u = D[c * N + ii], dn = D[d * N + ii];
      if (fragMask) { const m = fragMask.arr, f = fragMask.id; if (m[jj * N + a] !== f) r = 0; if (m[jj * N + b] !== f) l = 0; if (m[c * N + ii] !== f) u = 0; if (m[d * N + ii] !== f) dn = 0; }
      out[0] = r - l; out[1] = u - dn;
    };
    const g00 = [0, 0], g10 = [0, 0], g01 = [0, 0], g11 = [0, 0];
    g(i, j, g00); g(i + 1, j, g10); g(i, j + 1, g01); g(i + 1, j + 1, g11);
    let gx = (g00[0] * (1 - tx) + g10[0] * tx) * (1 - ty) + (g01[0] * (1 - tx) + g11[0] * tx) * ty;
    let gy = (g00[1] * (1 - tx) + g10[1] * tx) * (1 - ty) + (g01[1] * (1 - tx) + g11[1] * tx) * ty;
    let l = Math.hypot(gx, gy);
    if (l < 1e-5) { gx = 0; gy = 1; l = 1; }
    gxo[e] = -gx / l; gyo[e] = -gy / l;
  }

  _wallDisp(x, y, z, ring) {
    if (ring === 0) return 0;
    const n = this.noise;
    return 0.17 * n.noise3(x * 0.8, y * 0.8, z * 0.9 + 3.0) + 0.06 * n.noise3(x * 2.5, y * 2.5, z * 2.5) + (ring === RING_Z.length - 1 ? 0.04 : 0.02);
  }

  update() {
    if (this.dirty.size === 0) return;
    let budget = 10;
    for (const key of this.dirty) {
      const ch = this.chunks[key];
      if (ch) this._buildChunk(ch);
      this.dirty.delete(key);
      if (--budget <= 0) break;
    }
  }

  _markDirtySample(i, j) {
    const NC = this.NC;
    for (let dj = -1; dj <= 0; dj++) for (let di = -1; di <= 0; di++) {
      const ci = i + di, cj = j + dj;
      if (ci < 0 || cj < 0 || ci >= this.N - 1 || cj >= this.N - 1) continue;
      const cx = Math.floor(ci / CH), cy = Math.floor(cj / CH);
      this.dirty.add(cy * NC + cx);
    }
  }

  // ---------------------------------------------------------------- queries --
  densityAt(x, y) {
    const N = this.N;
    const fi = (x - this.ox) / S, fj = (y - this.oy) / S;
    if (fi < 0 || fj < 0 || fi >= N - 1 || fj >= N - 1) return 0;
    const i = fi | 0, j = fj | 0, tx = fi - i, ty = fj - j;
    const k = j * N + i, D = this.D;
    return (D[k] * (1 - tx) + D[k + 1] * tx) * (1 - ty) + (D[k + N] * (1 - tx) + D[k + N + 1] * tx) * ty;
  }
  solidAt(x, y) { return this.densityAt(x, y) >= ISO; }
  // outward normal (towards empty space)
  normalAt(x, y, out) {
    const e = S * 0.5;
    const gx = this.densityAt(x + e, y) - this.densityAt(x - e, y);
    const gy = this.densityAt(x, y + e) - this.densityAt(x, y - e);
    const l = Math.hypot(gx, gy);
    if (l < 1e-6) { out.x = 0; out.y = 0; return 0; }
    out.x = -gx / l; out.y = -gy / l; return l;
  }
  sampleIndexAt(x, y) {
    const i = Math.round((x - this.ox) / S), j = Math.round((y - this.oy) / S);
    if (i < 0 || j < 0 || i >= this.N || j >= this.N) return -1;
    return j * this.N + i;
  }
  matAt(x, y) {
    // material of the nearest solid sample
    const i = Math.round((x - this.ox) / S), j = Math.round((y - this.oy) / S);
    let best = 0, bd = 9;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ii = i + di, jj = j + dj;
      if (ii < 0 || jj < 0 || ii >= this.N || jj >= this.N) continue;
      const k = jj * this.N + ii;
      if (this.D[k] < 0.2 || !this.mat[k]) continue;
      const d = di * di + dj * dj;
      if (d < bd) { bd = d; best = this.mat[k]; }
    }
    return best;
  }

  // March along a ray, return first solid hit
  raycast(x0, y0, dx, dy, maxDist, out) {
    const step = S * 0.22;
    let prevT = 0;
    for (let t = 0; t <= maxDist; t += step) {
      const x = x0 + dx * t, y = y0 + dy * t;
      if (this.densityAt(x, y) >= ISO) {
        let a = prevT, b = t;
        for (let it = 0; it < 6; it++) { const m = (a + b) / 2; if (this.densityAt(x0 + dx * m, y0 + dy * m) >= ISO) b = m; else a = m; }
        out.x = x0 + dx * b; out.y = y0 + dy * b; out.t = b; return true;
      }
      prevT = t;
    }
    return false;
  }

  // Collect contour segments near a point (for collision)
  _gatherSegs(x, y, r) {
    const N = this.N, D = this.D;
    const i0 = Math.max(0, Math.floor((x - r - this.ox) / S)), i1 = Math.min(N - 2, Math.floor((x + r - this.ox) / S));
    const j0 = Math.max(0, Math.floor((y - r - this.oy) / S)), j1 = Math.min(N - 2, Math.floor((y + r - this.oy) / S));
    let n = 0; const sg = this.segs;
    const push = (ax, ay, bx, by) => { if (n >= 64) return; const o = n * 6; sg[o] = ax; sg[o + 1] = ay; sg[o + 2] = bx; sg[o + 3] = by; n++; };
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const k0 = j * N + i;
      const d0 = D[k0], d1 = D[k0 + 1], d2 = D[k0 + N + 1], d3 = D[k0 + N];
      const s0 = d0 >= ISO, s1 = d1 >= ISO, s2 = d2 >= ISO, s3 = d3 >= ISO;
      const cs = (s0 ? 1 : 0) | (s1 ? 2 : 0) | (s2 ? 4 : 0) | (s3 ? 8 : 0);
      if (cs === 0 || cs === 15) continue;
      const x0 = this.ox + i * S, y0 = this.oy + j * S, x1 = x0 + S, y1 = y0 + S;
      const pts = [];
      if (s0 !== s1) { const t = (ISO - d0) / (d1 - d0); pts[0] = [x0 + t * S, y0]; }
      if (s1 !== s2) { const t = (ISO - d1) / (d2 - d1); pts[1] = [x1, y0 + t * S]; }
      if (s2 !== s3) { const t = (ISO - d2) / (d3 - d2); pts[2] = [x1 - t * S, y1]; }
      if (s3 !== s0) { const t = (ISO - d3) / (d0 - d3); pts[3] = [x0, y1 - t * S]; }
      const c = (d0 + d1 + d2 + d3) * 0.25;
      if (cs === 5) { if (c >= ISO) { push(...pts[0], ...pts[1]); push(...pts[2], ...pts[3]); } else { push(...pts[0], ...pts[3]); push(...pts[2], ...pts[1]); } }
      else if (cs === 10) { if (c >= ISO) { push(...pts[1], ...pts[2]); push(...pts[3], ...pts[0]); } else { push(...pts[1], ...pts[0]); push(...pts[3], ...pts[2]); } }
      else { const e = []; for (let q = 0; q < 4; q++) if (pts[q]) e.push(pts[q]); if (e.length === 2) push(e[0][0], e[0][1], e[1][0], e[1][1]); }
    }
    this.segCount = n;
    return n;
  }

  // Resolve a circle against terrain. Mutates pos (Vector2-like) & vel; returns contact info.
  collideCircle(pos, vel, r, info) {
    info.hit = false; info.nx = 0; info.ny = 0; info.count = 0;
    const tmpN = { x: 0, y: 0 };
    for (let iter = 0; iter < 4; iter++) {
      // deep penetration escape
      if (this.densityAt(pos.x, pos.y) >= ISO) {
        this.normalAt(pos.x, pos.y, tmpN);
        if (tmpN.x === 0 && tmpN.y === 0) { tmpN.x = pos.x; tmpN.y = pos.y; const l = Math.hypot(tmpN.x, tmpN.y) || 1; tmpN.x /= l; tmpN.y /= l; }
        pos.x += tmpN.x * S * 0.35; pos.y += tmpN.y * S * 0.35;
        const vn = vel.x * tmpN.x + vel.y * tmpN.y;
        if (vn < 0) { vel.x -= vn * tmpN.x; vel.y -= vn * tmpN.y; }
        info.hit = true; info.nx += tmpN.x; info.ny += tmpN.y; info.count++;
        continue;
      }
      const n = this._gatherSegs(pos.x, pos.y, r + S);
      let best = -1, bestPen = 0, bnx = 0, bny = 0;
      const sg = this.segs;
      for (let s = 0; s < n; s++) {
        const o = s * 6;
        const ax = sg[o], ay = sg[o + 1], bx = sg[o + 2], by = sg[o + 3];
        const ex = bx - ax, ey = by - ay;
        const ll = ex * ex + ey * ey;
        let t = ll > 1e-9 ? ((pos.x - ax) * ex + (pos.y - ay) * ey) / ll : 0;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const qx = ax + ex * t, qy = ay + ey * t;
        let dx = pos.x - qx, dy = pos.y - qy;
        const d = Math.hypot(dx, dy);
        if (d < r) {
          const pen = r - d;
          if (pen > bestPen) {
            bestPen = pen; best = s;
            if (d > 1e-5) { bnx = dx / d; bny = dy / d; }
            else { this.normalAt(qx, qy, tmpN); bnx = tmpN.x; bny = tmpN.y; }
          }
        }
      }
      if (best < 0) break;
      pos.x += bnx * (bestPen + 0.001); pos.y += bny * (bestPen + 0.001);
      const vn = vel.x * bnx + vel.y * bny;
      if (vn < 0) { vel.x -= vn * bnx; vel.y -= vn * bny; }
      info.hit = true; info.nx += bnx; info.ny += bny; info.count++;
    }
    if (info.hit) { const l = Math.hypot(info.nx, info.ny) || 1; info.nx /= l; info.ny /= l; }
    return info;
  }

  // ------------------------------------------------------------------ digging
  // Returns number of samples broken; pushes broken sample indices into out.broken
  dig(x, y, radius, power, toolTier, out, opts = {}) {
    const N = this.N, D = this.D;
    const i0 = Math.max(1, Math.floor((x - radius - this.ox) / S)), i1 = Math.min(N - 2, Math.ceil((x + radius - this.ox) / S));
    const j0 = Math.max(1, Math.floor((y - radius - this.oy) / S)), j1 = Math.min(N - 2, Math.ceil((y + radius - this.oy) / S));
    const r2 = radius * radius;
    let hardest = 0, blocked = false, touched = 0, matHit = 0, maxRemoved = 0;
    const tierFloor = opts.tierFloor ?? 0.22;
    for (let j = j0; j <= j1; j++) {
      const py = this.oy + j * S, dy = py - y;
      for (let i = i0; i <= i1; i++) {
        const k = j * N + i;
        const old = D[k];
        if (old <= 0) continue;
        const px = this.ox + i * S, dx = px - x;
        const dd = dx * dx + dy * dy;
        if (dd > r2) continue;
        const m = this.mat[k];
        const md = MATS[m] || MATS[1];
        let pen = 1;
        if (md.tier > toolTier) { pen = Math.pow(tierFloor, md.tier - toolTier); blocked = true; }
        if (md.tier > hardest) hardest = md.tier;
        const f = 1 - dd / r2;
        let hard = md.hard * (this.ore[k] ? 1.25 : 1);
        const rem = power * f * pen / hard;
        let nd = old - rem;
        if (nd < 0) nd = 0;
        if (old >= ISO && nd < ISO) { out.broken.push(k); nd = Math.min(nd, 0.32); this.solidCount--; }
        D[k] = nd;
        touched++;
        if (rem > maxRemoved && old >= ISO * 0.6) { maxRemoved = rem; matHit = m; }
        this._markDirtySample(i, j);
      }
    }
    out.blocked = blocked; out.touched = touched; out.mat = matHit; out.hardest = hardest;
    return out.broken.length;
  }

  massFraction() { return this.solidCount / this.solidInitial; }

  // Instantly clear a disc (used for meteors / scripted events)
  carve(x, y, radius) {
    const out = { broken: [] };
    this.dig(x, y, radius, 999, 99, out, { tierFloor: 1 });
    return out.broken;
  }

  // ----------------------------------------------------------- fragmentation
  buildFragments(count, rng) {
    const N = this.N, D = this.D;
    const ids = new Int16Array(N * N).fill(-1);
    const seeds = [];
    let cxs = 0, cys = 0, cn = 0;
    for (let k = 0; k < N * N; k++) if (D[k] >= ISO) { cxs += k % N; cys += (k / N) | 0; cn++; }
    if (cn === 0) return [];
    const cx = cxs / cn, cy = cys / cn;
    const Rg = Math.sqrt(cn / Math.PI);
    for (let s = 0; s < count; s++) {
      const a = (s / count) * Math.PI * 2 + rng.range(-0.3, 0.3);
      const rr = s < 3 ? rng.range(0, 0.3) : rng.range(0.35, 0.95);
      seeds.push([cx + Math.cos(a) * Rg * rr, cy + Math.sin(a) * Rg * rr]);
    }
    const bbox = seeds.map(() => [1e9, 1e9, -1e9, -1e9]);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = j * N + i;
      if (D[k] <= 0.01) continue;
      let best = 0, bd = 1e18;
      // jitter for organic cracks
      const jx = i + this.noise.noise2(i * 0.15, j * 0.15) * 4, jy = j + this.noise.noise2(i * 0.15 + 50, j * 0.15) * 4;
      for (let s = 0; s < seeds.length; s++) { const d = (seeds[s][0] - jx) ** 2 + (seeds[s][1] - jy) ** 2; if (d < bd) { bd = d; best = s; } }
      ids[k] = best;
      const b = bbox[best];
      if (i < b[0]) b[0] = i; if (j < b[1]) b[1] = j; if (i > b[2]) b[2] = i; if (j > b[3]) b[3] = j;
    }
    const frags = [];
    for (let s = 0; s < seeds.length; s++) {
      const b = bbox[s];
      if (b[2] < b[0]) continue;
      const n = this._meshRange(D, Math.max(0, b[0] - 1), Math.min(N - 1, b[2] + 1), Math.max(0, b[1] - 1), Math.min(N - 1, b[3] + 1), ZF, true, 1.0, false, { arr: ids, id: s });
      if (n < 3) continue;
      const g = this._scratchToGeometry(n);
      // also add a back cap so fragments look solid from behind
      const center = new THREE.Vector3(this.ox + seeds[s][0] * S, this.oy + seeds[s][1] * S, 0);
      g.translate(-center.x, -center.y, 0);
      g.computeBoundingSphere();
      frags.push({ geometry: g, center, size: Math.sqrt((b[2] - b[0]) * (b[3] - b[1])) * S });
    }
    return frags;
  }

  dispose() {
    for (const ch of this.chunks) ch.geo.dispose();
    if (this.backMesh) this.backMesh.geometry.dispose();
    this.chunks = [];
  }
}
