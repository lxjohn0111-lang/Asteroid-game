// Ore / gem geometry + materials (shared by embedded veins and loot pickups)
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ORES } from '../data.js';
import { rockGeo, crystalGeo, gemGeo } from './kit.js';

function clean(g) {
  let n = g.index ? g.toNonIndexed() : g.clone();
  for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal') n.deleteAttribute(k);
  return n;
}
function place(g, p, r, s = 1) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(s, s, s));
  const c = clean(g); c.applyMatrix4(m); return c;
}

let assets = null;
export function oreAssets() {
  if (assets) return assets;
  assets = [null];
  for (let i = 1; i < ORES.length; i++) {
    const o = ORES[i];
    let geo; let mat;
    const color = new THREE.Color(o.color);
    switch (o.kind) {
      case 'nugget':
        geo = mergeGeometries([place(rockGeo(0.15, 1, 0.38, i * 3), [0, 0, 0], [0, 0, 0]), place(rockGeo(0.09, 1, 0.3, i * 5), [0.13, 0.05, 0.03], [0.5, 0.2, 0])]);
        mat = new THREE.MeshPhysicalMaterial({ color, metalness: o.metal, roughness: o.rough, clearcoat: 0.3, envMapIntensity: 1.6, emissive: color.clone().multiplyScalar(o.emissive) });
        break;
      case 'crystalnugget':
        geo = mergeGeometries([place(rockGeo(0.13, 1, 0.3, 77), [0, 0, 0], [0, 0, 0]), place(crystalGeo(0.05, 0.22, 6), [0.02, 0.08, 0], [0, 0, 0.3]), place(crystalGeo(0.04, 0.18, 6), [-0.06, 0.05, 0.02], [0.2, 0, -0.6])]);
        mat = new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: o.rough, clearcoat: 1, envMapIntensity: 2.2, flatShading: true, emissive: color.clone().multiplyScalar(o.emissive) });
        break;
      case 'hexgem':
        geo = mergeGeometries([place(crystalGeo(0.07, 0.34, 6), [0, -0.12, 0], [0, 0, 0]), place(crystalGeo(0.055, 0.26, 6), [0.08, -0.1, 0.02], [0.2, 0, -0.5]), place(crystalGeo(0.05, 0.24, 6), [-0.08, -0.1, -0.02], [-0.2, 0, 0.55]), place(crystalGeo(0.04, 0.18, 6), [0.0, -0.1, 0.07], [0.6, 0, 0])]);
        mat = new THREE.MeshPhysicalMaterial({ color, metalness: 0, roughness: 0.03, clearcoat: 1, flatShading: true, envMapIntensity: 2.6, iridescence: 0.3, emissive: color.clone().multiplyScalar(o.emissive), transparent: true, opacity: 0.92 });
        break;
      case 'gem':
        geo = mergeGeometries([place(new THREE.OctahedronGeometry(0.13, 0), [0, 0, 0], [0.3, 0.4, 0], 1), place(new THREE.OctahedronGeometry(0.08, 0), [0.12, -0.04, 0.03], [0.6, 0.1, 0.4], 1), place(new THREE.OctahedronGeometry(0.07, 0), [-0.11, -0.05, 0.02], [0.1, 0.7, 0.2], 1)]);
        mat = new THREE.MeshPhysicalMaterial({ color, metalness: 0, roughness: 0.02, clearcoat: 1, flatShading: true, envMapIntensity: 2.8, iridescence: 0.2, emissive: color.clone().multiplyScalar(o.emissive), transparent: true, opacity: 0.93 });
        break;
      case 'diamond':
        geo = clean(gemGeo(0.16, 0.24, 10));
        geo.rotateX(0.25);
        mat = new THREE.MeshPhysicalMaterial({ color, metalness: 0, roughness: 0.0, clearcoat: 1, flatShading: true, envMapIntensity: 4, iridescence: 0.6, iridescenceIOR: 1.8, emissive: new THREE.Color(0.35, 0.45, 0.5), transparent: true, opacity: 0.9 });
        break;
      case 'opal':
        geo = clean(new THREE.SphereGeometry(0.14, 24, 16)); geo.scale(1.25, 0.8, 0.9);
        mat = new THREE.MeshPhysicalMaterial({ color, metalness: 0.1, roughness: 0.1, clearcoat: 1, iridescence: 1, iridescenceIOR: 2.0, iridescenceThicknessMinimum: 200, iridescenceThicknessMaximum: 900, envMapIntensity: 2.4, emissive: color.clone().multiplyScalar(o.emissive) });
        break;
      case 'unob':
        geo = mergeGeometries([0, 1, 2, 3, 4].map((k) => place(crystalGeo(0.05, 0.3 + (k % 2) * 0.1, 5), [Math.cos(k * 1.3) * 0.04, -0.12, Math.sin(k * 1.3) * 0.04], [Math.cos(k * 1.3) * 0.5, 0, Math.sin(k * 1.3) * 0.5])));
        mat = new THREE.MeshPhysicalMaterial({ color, metalness: 0.2, roughness: 0.05, clearcoat: 1, flatShading: true, emissive: color.clone().multiplyScalar(o.emissive), envMapIntensity: 2 });
        break;
      case 'cheese': {
        const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.lineTo(0.32, 0); shape.lineTo(0.0, 0.2); shape.lineTo(0, 0);
        let g = new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 });
        g.center();
        g = clean(g);
        const p = g.attributes.position; const cols = new Float32Array(p.count * 3);
        const holes = [[0.05, 0.02, 0.09], [-0.06, -0.04, 0.1], [0.0, -0.06, -0.06], [-0.1, 0.0, -0.09], [0.1, -0.05, 0.0]];
        for (let v = 0; v < p.count; v++) {
          const x = p.getX(v), y = p.getY(v), z = p.getZ(v);
          let d = 1;
          for (const h of holes) { const dd = Math.hypot(x - h[0], y - h[1], z - h[2]); if (dd < 0.05) d = Math.min(d, 0.55 + dd * 5); }
          cols.set([d, d * 0.95, d * 0.8], v * 3);
        }
        g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
        geo = g;
        mat = new THREE.MeshPhysicalMaterial({ color, vertexColors: true, roughness: 0.55, metalness: 0, sheen: 0.5, sheenColor: new THREE.Color(1, 0.95, 0.7), emissive: color.clone().multiplyScalar(0.06) });
        break;
      }
    }
    geo.computeBoundingSphere();
    if (!geo.attributes.normal) geo.computeVertexNormals();
    assets.push({ geo, mat, ore: o });
  }
  return assets;
}
