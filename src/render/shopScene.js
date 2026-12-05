// ============================================================================
//  Barry's Bargain Bunker — a fully lit 3D shop interior shown between missions.
// ============================================================================
import * as THREE from 'three';
import { G, mesh, rockGeo } from '../models/kit.js';
import { M } from '../render/materials.js';
import { Tex } from '../render/textures.js';
import { Jelly } from '../models/jelly.js';
import { buildTool } from '../models/tools.js';
import { buildArtifact } from '../models/artifacts.js';
import { buildChest, buildTNT, buildFuel, buildMystery, buildSatellite } from '../models/props.js';
import { TOOLS } from '../data.js';

function canvasTex(w, h, fn, repeat = null) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); fn(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

function wallTex() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#3b4148'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, '#2c3137'); gr.addColorStop(0.5, '#4c535b'); gr.addColorStop(1, '#2a2f35'); g.fillStyle = gr; g.fillRect(x, 0, 32, h); }
    g.fillStyle = 'rgba(0,0,0,0.35)'; for (let y = 0; y < h; y += 128) g.fillRect(0, y, w, 4);
    g.fillStyle = '#9aa3ad'; for (let y = 6; y < h; y += 128) for (let x = 16; x < w; x += 64) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(120,70,30,${Math.random() * 0.25})`; const x = Math.random() * w, y = Math.random() * h; g.fillRect(x, y, 2 + Math.random() * 6, 10 + Math.random() * 60); }
  }, [3, 1.5]);
}
function floorTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#1d2024'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#3a4048'; g.lineWidth = 3;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i < 400; i++) g.fillRect(Math.random() * w, Math.random() * h, 1, 1);
  }, [6, 6]);
}
function neonTex(text, sub) {
  return canvasTex(1024, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'italic 900 120px "Arial Black", Impact, sans-serif';
    g.shadowColor = '#ff7a1a'; g.shadowBlur = 30; g.fillStyle = '#ffd7a8';
    g.fillText(text, w / 2, h * 0.4);
    g.font = 'bold 54px Arial, sans-serif';
    g.shadowColor = '#3af0ff'; g.fillStyle = '#c8fbff';
    g.fillText(sub, w / 2, h * 0.82);
  });
}
function posterTex(title, body, bg, fg) {
  return canvasTex(256, 360, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 30; i++) g.fillRect(0, Math.random() * h, w, 1);
    g.fillStyle = fg; g.textAlign = 'center';
    g.font = '900 40px Impact, "Arial Black", sans-serif'; g.fillText(title, w / 2, 70);
    g.font = 'bold 22px Arial'; body.split('\n').forEach((l, i) => g.fillText(l, w / 2, 130 + i * 30));
    g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
  });
}

export class ShopScene {
  constructor(envMap) {
    const s = this.scene = new THREE.Scene();
    s.environment = envMap;
    s.environmentIntensity = 0.3;
    s.background = new THREE.Color(0x07080c);
    s.fog = new THREE.Fog(0x07080c, 14, 30);
    this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 80);
    this.t = 0;
    this.par = new THREE.Vector2();
    // --- room ---
    const wall = new THREE.MeshStandardMaterial({ map: wallTex(), roughness: 0.55, metalness: 0.7 });
    const floor = new THREE.MeshStandardMaterial({ map: floorTex(), roughness: 0.6, metalness: 0.8 });
    s.add(mesh(G.plane(30, 12), wall, { p: [0, 5, -4.5], cast: false }));
    s.add(mesh(G.plane(16, 12), wall, { p: [-7.5, 5, 2], r: [0, Math.PI / 2, 0], cast: false }));
    s.add(mesh(G.plane(16, 12), wall, { p: [7.5, 5, 2], r: [0, -Math.PI / 2, 0], cast: false }));
    const fl = mesh(G.plane(30, 20), floor, { p: [0, 0, 2], r: [-Math.PI / 2, 0, 0], cast: false });
    s.add(fl);
    s.add(mesh(G.plane(30, 20), M.matte(0x16181c, 0.9), { p: [0, 7.5, 2], r: [Math.PI / 2, 0, 0], cast: false }));
    // pipes along ceiling
    for (let i = 0; i < 3; i++) s.add(mesh(G.cyl(0.08 + i * 0.03, 0.08 + i * 0.03, 30, 12), M.copper(), { p: [0, 6.8 - i * 0.25, -4.2 + i * 0.25], r: [0, 0, Math.PI / 2] }));
    // hazard stripe along the floor edge
    s.add(mesh(G.box(30, 0.2, 0.06), M.tex(Tex.stripes(), 0.6), { p: [0, 0.1, -4.45], cast: false }));
    // porthole window to space
    const port = new THREE.Group(); port.position.set(4.6, 4.2, -4.4);
    port.add(mesh(G.torus(1.05, 0.14, 16, 48), M.steel()));
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; port.add(mesh(G.sphere(0.05, 8, 6), M.chrome(), { p: [Math.cos(a) * 1.05, Math.sin(a) * 1.05, 0.12] })); }
    const spaceTex = canvasTex(256, 256, (g, w, h) => {
      const gr = g.createRadialGradient(w * 0.3, h * 0.7, 10, w * 0.5, h * 0.5, w * 0.7); gr.addColorStop(0, '#20305a'); gr.addColorStop(1, '#03040a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,255,255,${Math.random()})`; g.fillRect(Math.random() * w, Math.random() * h, Math.random() < 0.1 ? 2 : 1, Math.random() < 0.1 ? 2 : 1); }
      const eg = g.createRadialGradient(w * 0.7, h * 0.35, 4, w * 0.7, h * 0.35, 50); eg.addColorStop(0, '#9fd8ff'); eg.addColorStop(0.6, '#2a7bd8'); eg.addColorStop(1, 'rgba(20,60,160,0)'); g.fillStyle = eg; g.beginPath(); g.arc(w * 0.7, h * 0.35, 50, 0, 7); g.fill();
    });
    port.add(mesh(G.circle(1.0, 40), new THREE.MeshBasicMaterial({ map: spaceTex }), { p: [0, 0, -0.02], cast: false }));
    port.add(mesh(G.circle(1.0, 40), M.glass(0xcfe8ff, 0.12), { p: [0, 0, 0.04], cast: false }));
    s.add(port);
    // neon sign
    const neon = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), new THREE.MeshBasicMaterial({ map: neonTex("BARRY'S", 'BARGAIN BUNKER · NO REFUNDS'), transparent: true, color: new THREE.Color(1.3, 1.3, 1.3), toneMapped: true }));
    neon.position.set(-1.2, 5.6, -4.35);
    s.add(neon);
    this.neon = neon;
    s.add(mesh(G.box(6.8, 1.9, 0.08), M.darkMetal(), { p: [-1.2, 5.6, -4.42] }));
    // posters
    const posters = [['DIG!', 'Asteroids won\'t\ncrack themselves\n\n— Barry', '#ffcf3a', '#2a1a00'], ['SALE', 'Everything\n0% OFF\n(Best deal!)', '#ff4f6d', '#fff3e0'], ['WANTED', 'Big Kevin\nDead or\nGravel', '#e8d9b0', '#3a2410']];
    posters.forEach(([t, b, bg, fg], i) => s.add(mesh(G.plane(1.1, 1.55), M.tex(posterTex(t, b, bg, fg), 0.8), { p: [-6.2 + i * 1.35 + (i === 2 ? 9.6 : 0), 3.2 - (i % 2) * 0.2, -4.38], r: [0, 0, (i - 1) * 0.05], cast: false })));
    // shelves with tools
    this.shelfTools = [];
    const shelfMat = M.tex(Tex.wood(), 0.6, 0, { color: 0x8a5a3a });
    for (let row = 0; row < 2; row++) {
      const y = 1.9 + row * 1.35;
      s.add(mesh(G.box(6.2, 0.1, 0.8), shelfMat, { p: [-2.0, y, -3.95] }));
      for (const x of [-5, 1]) s.add(mesh(G.box(0.08, 0.35, 0.7), M.darkMetal(), { p: [x, y - 0.2, -3.95] }));
    }
    TOOLS.forEach((t, i) => {
      const tg = buildTool(t.key).group;
      const holder = new THREE.Group();
      holder.add(tg);
      const row = i < 4 ? 1 : 0;
      holder.position.set(-4.4 + (i % 4) * 1.55, 1.98 + row * 1.35 + 0.25, -3.85);
      holder.rotation.set(0, 0, 0.55);
      tg.scale.setScalar(0.95);
      s.add(holder);
      const tag = mesh(G.plane(0.42, 0.18), M.tex(Tex.label('$' + (t.price >= 1000 ? Math.round(t.price / 1000) + 'K' : t.price), '#fff7d6', '#c41a1a', 256, 110, 'bold 70px Arial Black'), 0.7), { p: [holder.position.x + 0.1, 1.86 + row * 1.35, -3.52], r: [-0.2, 0, 0], cast: false });
      s.add(tag);
      this.shelfTools.push({ holder, tag, idx: i });
    });
    // counter
    const counter = new THREE.Group(); counter.position.set(-1.8, 0, 0.2);
    counter.add(mesh(G.rbox(4.4, 1.15, 1.1, 0.05, 3), M.tex(Tex.wood(), 0.55, 0, { color: 0x9a6a46 }), { p: [0, 0.575, 0] }));
    counter.add(mesh(G.rbox(4.6, 0.09, 1.25, 0.03, 2), M.metal(0x8c939b, 0.25), { p: [0, 1.19, 0] }));
    counter.add(mesh(G.box(4.42, 0.12, 0.02), M.tex(Tex.stripes(), 0.6), { p: [0, 0.2, 0.56], cast: false }));
    // cash register
    const reg = new THREE.Group(); reg.position.set(1.5, 1.24, 0.05);
    reg.add(mesh(G.rbox(0.8, 0.38, 0.55, 0.04, 2), M.plastic(0xc7ccd3, 0.35), { p: [0, 0.19, 0] }));
    reg.add(mesh(G.rbox(0.6, 0.32, 0.06, 0.02, 2), M.plastic(0x222428, 0.4), { p: [0, 0.55, -0.12], r: [-0.25, 0, 0] }));
    const scr = mesh(G.plane(0.5, 0.24), new THREE.MeshBasicMaterial({ map: Tex.screen('#39ff9c'), color: new THREE.Color(1.6, 1.6, 1.6) }), { p: [0, 0.56, -0.085], r: [-0.25, 0, 0], cast: false });
    reg.add(scr);
    for (let i = 0; i < 12; i++) reg.add(mesh(G.rbox(0.09, 0.03, 0.08, 0.01, 1), M.plastic(i % 4 === 3 ? 0xff7a1a : 0xf2f2f2, 0.4), { p: [-0.25 + (i % 4) * 0.13, 0.4, 0.05 + Math.floor(i / 4) * 0.08 - 0.08] }));
    counter.add(reg);
    // piles of loot on counter
    for (let i = 0; i < 14; i++) counter.add(mesh(G.cyl(0.07, 0.07, 0.02, 16), M.gold(), { p: [-1.6 + Math.random() * 0.5, 1.25 + i * 0.022, 0.15 + Math.random() * 0.04] }));
    counter.add(mesh(G.octa(0.12), M.gem(0x28e07a, 0.4), { p: [-0.9, 1.33, 0.2] }));
    counter.add(mesh(G.octa(0.1), M.gem(0xff2350, 0.4), { p: [-0.7, 1.32, 0.0] }));
    // bell
    counter.add(mesh(G.hemi(0.09, 20, 10), M.gold(), { p: [0.6, 1.24, 0.3] }));
    counter.add(mesh(G.sphere(0.02, 8, 6), M.gold(), { p: [0.6, 1.34, 0.3] }));
    s.add(counter);
    // Barry behind the counter
    this.barry = new Jelly({ color: 0xffa040, accessory: 'barry', eyeColor: 0x6a3a10 });
    this.barry.root.position.set(-2.4, 0.62, -0.8);
    this.barry.root.scale.setScalar(1.9);
    s.add(this.barry.root);
    // Gus visiting
    this.gus = new Jelly({ color: 0x6ef04a, helmet: true, jetpack: true, antenna: true, eyeColor: 0x2b7bff });
    this.gus.root.position.set(0.3, 0, 2.3);
    this.gus.root.scale.setScalar(1.25);
    this.gus.yaw.rotation.y = -0.7;
    s.add(this.gus.root);
    // crates & props
    const crate = M.tex(Tex.wood(), 0.7, 0, { color: 0xb07a50 });
    s.add(mesh(G.rbox(1.1, 1.1, 1.1, 0.04, 2), crate, { p: [-5.9, 0.55, -2.5], r: [0, 0.3, 0] }));
    s.add(mesh(G.rbox(0.9, 0.9, 0.9, 0.04, 2), crate, { p: [-5.5, 1.55, -2.6], r: [0, -0.2, 0] }));
    const ch = buildChest(2).group; ch.position.set(3.6, 0, -2.6); ch.scale.setScalar(1.3); ch.rotation.y = -0.4; s.add(ch);
    const tnt = buildTNT().group; tnt.position.set(5.3, 0, -1.6); tnt.rotation.y = -0.7; tnt.scale.setScalar(1.2); s.add(tnt);
    const fuel = buildFuel().group; fuel.position.set(4.3, 0, -0.4); fuel.rotation.y = -0.8; fuel.scale.setScalar(1.4); s.add(fuel);
    const mys = buildMystery().group; mys.position.set(-5.2, 0, 0.6); mys.rotation.y = 0.5; s.add(mys);
    const sat = buildSatellite().group; sat.position.set(2.2, 6.0, -2.4); sat.scale.setScalar(0.9); s.add(sat); this.sat = sat;
    for (let i = 0; i < 5; i++) s.add(mesh(rockGeo(0.3 + Math.random() * 0.2, 2, 0.3, i + 3), M.matte(0x6f6a66, 0.95), { p: [5.6 + Math.random() * 0.8, 0.25, 0.6 + i * 0.4] }));
    // museum display case (filled with owned artifacts)
    this.case = new THREE.Group(); this.case.position.set(5.3, 0, -3.3); this.case.rotation.y = -0.5;
    this.case.add(mesh(G.rbox(1.8, 1.0, 0.9, 0.04, 2), M.darkMetal(), { p: [0, 0.5, 0] }));
    this.case.add(mesh(G.box(1.75, 1.2, 0.85), M.glass(0xcfe8ff, 0.12), { p: [0, 1.6, 0], cast: false }));
    this.case.add(mesh(G.box(1.8, 0.06, 0.9), M.darkMetal(), { p: [0, 2.22, 0] }));
    this.caseItems = new THREE.Group(); this.caseItems.position.y = 1.0;
    this.case.add(this.caseItems);
    s.add(this.case);
    // lighting
    s.add(new THREE.HemisphereLight(0x7d8cff, 0x2a1a10, 0.5));
    const key = new THREE.SpotLight(0xffd7a0, 55, 22, 0.6, 0.55, 1.6); key.position.set(-1.5, 7, 4); key.target.position.set(-1.5, 0.8, -1); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; s.add(key, key.target);
    const neonL = new THREE.PointLight(0xff8a3a, 7, 9, 1.8); neonL.position.set(-1.2, 5.0, -3.2); s.add(neonL);
    const cyan = new THREE.PointLight(0x3af0ff, 5, 10, 1.8); cyan.position.set(5, 3, -2); s.add(cyan);
    const fill = new THREE.DirectionalLight(0x9fb8ff, 0.8); fill.position.set(6, 3, 6); s.add(fill);
    this.neonL = neonL;
    // hanging lamps
    for (const x of [-4, 1]) {
      const lamp = new THREE.Group(); lamp.position.set(x, 6.2, -0.8);
      lamp.add(mesh(G.cyl(0.01, 0.01, 1.4, 6), M.black(), { p: [0, 0.7, 0] }));
      lamp.add(mesh(G.cone(0.42, 0.35, 24, 1, true), M.metal(0x2e6b4a, 0.4), { p: [0, -0.1, 0] }));
      lamp.add(mesh(G.sphere(0.12, 12, 8), M.glow(0xfff0c0, 2), { p: [0, -0.18, 0], cast: false }));
      s.add(lamp);
    }
    // receive shadows
    s.traverse((o) => { if (o.isMesh) { o.receiveShadow = true; } });
    this.speech = null;
  }

  refresh(progress) {
    // tools: owned ones get a "SOLD" look, current tool is held by Gus
    for (const st of this.shelfTools) {
      const owned = progress.s.toolsOwned[st.idx];
      st.holder.visible = !owned || st.idx !== progress.s.tool;
      st.tag.visible = !owned;
    }
    if (this.gusTool) this.gus.root.remove(this.gusTool);
    const t = buildTool(TOOLS[progress.s.tool].key);
    this.gusTool = new THREE.Group(); this.gusTool.add(t.group);
    this.gusTool.position.set(0.45, 0.55, 0.25); this.gusTool.rotation.set(0, 0, 1.2);
    t.group.scale.setScalar(0.85);
    this.gus.root.add(this.gusTool);
    // museum case
    while (this.caseItems.children.length) this.caseItems.remove(this.caseItems.children[0]);
    const owned = Object.keys(progress.s.artifacts).filter((k) => progress.s.artifacts[k] > 0).slice(-6);
    owned.forEach((k, i) => { const a = buildArtifact(k); a.scale.setScalar(0.55); a.position.set(-0.55 + (i % 3) * 0.55, 0.25 + Math.floor(i / 3) * 0.55, 0); this.caseItems.add(a); });
  }

  happy() { this.barry.impulse(0, 1.5); this.barry.land(8); this.barry.say(1.2); this.gus.land(6); this.gus.impulse(0.5, 0); }
  sad() { this.barry.impulse(1, 0); this.barry.say(0.8); }
  talk(t = 1) { this.barry.say(t); }

  update(dt, mouse, aspect) {
    this.t += dt;
    this.par.x += ((mouse.x - 0.5) - this.par.x) * Math.min(1, dt * 3);
    this.par.y += ((mouse.y - 0.5) - this.par.y) * Math.min(1, dt * 3);
    const wide = aspect > 1.2;
    this.camera.aspect = aspect; this.camera.fov = wide ? 42 : 60; this.camera.updateProjectionMatrix();
    const cx = wide ? 1.4 : -0.4;
    this.camera.position.set(cx + this.par.x * 0.8, 2.3 - this.par.y * 0.4, 8.2);
    this.camera.lookAt(cx - 0.4 + this.par.x * 0.2, 1.9, 0);
    this.barry.setLook(Math.sin(this.t * 0.6) * 0.5 + 0.3, Math.sin(this.t * 0.4) * 0.2);
    this.barry.yaw.rotation.y = Math.sin(this.t * 0.5) * 0.2 + 0.25;
    this.barry.update(dt, { x: 0, y: 0 });
    this.gus.setLook(-0.8, 0.2);
    this.gus.update(dt, { x: 0, y: 0 });
    this.neon.material.color.setScalar(1.3 + (Math.random() < 0.02 ? -0.8 : 0) + Math.sin(this.t * 30) * 0.03);
    this.neonL.intensity = 7 * (this.neon.material.color.r / 1.3);
    this.sat.rotation.y += dt * 0.3; this.sat.position.y = 6 + Math.sin(this.t * 0.8) * 0.1;
    for (const st of this.shelfTools) st.holder.rotation.y = Math.sin(this.t * 0.8 + st.idx) * 0.15;
    this.caseItems.rotation.y = Math.sin(this.t * 0.4) * 0.3;
  }

  // world position of Barry's head for the speech bubble
  barryHead(out) { this.barry.root.updateWorldMatrix(true, false); return out.set(-2.1, 2.6, -0.9); }
}
