// ============================================================================
//  JELLYNAUTS — Dig Before Impact
//  App bootstrap: renderer, lighting, scenes, game loop, flow & CrazyGames SDK.
// ============================================================================
import * as THREE from 'three';
import '@fontsource/lilita-one/latin-400.css';
import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-600.css';
import '@fontsource/fredoka/latin-700.css';
import './style.css';
import { SDK } from './sdk.js';
import { audio } from './audio.js';
import { Sky, SUN_DIR, EARTH_LIGHT_DIR } from './render/sky.js';
import { Post } from './render/post.js';
import { makeRockDetailTexture, Tex } from './render/textures.js';
import { createTerrainMaterial, shared } from './render/materials.js';
import { ShopScene } from './render/shopScene.js';
import { Effects, FloatText } from './game/effects.js';
import { Pickups } from './game/loot.js';
import { Player } from './game/player.js';
import { Input } from './game/input.js';
import { CameraRig } from './game/camera.js';
import { Mission } from './game/mission.js';
import { progress } from './game/progression.js';
import { buildCore, buildPod } from './models/props.js';
import { HUD } from './ui/hud.js';
import { Dialogue } from './ui/dialogue.js';
import { Screens } from './ui/screens.js';
import { Thumbs, Portraits } from './ui/minirender.js';
import { TIPS } from './data.js';
import { pick } from './core/util.js';

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

function detectQuality() {
  const coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  const small = Math.min(window.screen.width, window.screen.height) < 760;
  const mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
  if (mem <= 2 || cores <= 2) return 'low';
  if (coarse && small) return 'medium';
  return 'high';
}

function beamTexture() {
  const c = document.createElement('canvas'); c.width = 8; c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 64);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(0.5, 'rgba(255,255,255,1)'); gr.addColorStop(0.65, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 8, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildToolBeam() {
  const group = new THREE.Group();
  const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0.5, 0, 0);
  const bt = beamTexture();
  const mk = (color) => new THREE.MeshBasicMaterial({ map: bt, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const outer = new THREE.Mesh(geo, mk(new THREE.Color(3, 0.5, 0.4)));
  const inner = new THREE.Mesh(geo, mk(new THREE.Color(3, 3, 3)));
  const end = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: Tex.glow(), color: new THREE.Color(3, 1, 0.5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  const hole = new THREE.Group();
  hole.add(new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), new THREE.MeshBasicMaterial({ color: 0x000000 })));
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.95, 48), new THREE.MeshBasicMaterial({ map: Tex.ring(), color: new THREE.Color(1.6, 0.8, 3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  hole.add(ring);
  for (const m of [outer, inner, end]) { m.renderOrder = 22; m.frustumCulled = false; }
  hole.renderOrder = 23;
  group.add(outer, inner, end, hole);
  return { group, outer, inner, end, hole };
}

class App {
  constructor() {
    this.ui = document.getElementById('ui');
    this.canvas = document.getElementById('game');
    this.mode = 'loading';
    this.paused = false;
    this.adPlaying = false;
    this.m = null;
    this.zoomMul = 1;
    this.sdk = SDK;
    this.audio = audio;
    this.progress = progress;
    this.frameMs = 16; this.resScale = 1; this.resT = 0;
  }

  setLoad(p, txt) {
    const bar = document.querySelector('#loader .bar i');
    if (bar) bar.style.width = Math.round(p * 100) + '%';
    const t = document.querySelector('#loader .ltxt');
    if (t && txt) t.textContent = txt;
  }

  async boot() {
    this.setLoad(0.05, 'Contacting mission control…');
    await SDK.init();
    SDK.loadingStart();
    progress.load();
    const st = progress.s.settings;
    this.quality = st.quality === 'auto' ? detectQuality() : st.quality;
    audio.setMusicVolume(st.music); audio.setSfxVolume(st.sfx);
    audio.setExternalMute(SDK.settingsMuted);
    SDK.onMuteChange = (muted) => audio.setExternalMute(muted || this.adPlaying);
    SDK.onAdState = (playing) => { this.adPlaying = playing; audio.setExternalMute(playing || SDK.settingsMuted); };
    this.setLoad(0.12, 'Warming up the jelly…');
    await nextFrame();

    // ---------------- renderer ----------------
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.0;
    r.shadowMap.enabled = this.quality !== 'low';
    r.shadowMap.type = THREE.PCFShadowMap;
    this.pr = Math.min(window.devicePixelRatio || 1, this.quality === 'high' ? 1.75 : this.quality === 'medium' ? 1.25 : 1);
    r.setPixelRatio(this.pr);

    // ---------------- sky ----------------
    this.sky = new Sky(r, this.quality);
    this.sky.setDamage(progress.s.earthDamage);
    this.setLoad(0.3, 'Painting the galaxy…');
    await nextFrame();

    // ---------------- world scene ----------------
    const scene = this.scene = new THREE.Scene();
    scene.environment = this.sky.envMap;
    scene.environmentIntensity = 0.6;
    this.camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 2000);
    this.rig = new CameraRig(this.camera);
    // lights rotate with the camera roll so lighting stays consistent on screen
    const lr = this.lightRig = new THREE.Group();
    scene.add(lr);
    const sun = this.sun = new THREE.DirectionalLight(0xfff0dc, 2.7);
    sun.position.copy(SUN_DIR).multiplyScalar(40);
    sun.target.position.set(0, 0, 0);
    lr.add(sun, sun.target);
    sun.castShadow = r.shadowMap.enabled;
    const sm = this.quality === 'high' ? 2048 : 1024;
    sun.shadow.mapSize.set(sm, sm);
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 5, far: 90 });
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
    const rim = new THREE.DirectionalLight(0x6fa8ff, 1.6);
    rim.position.copy(EARTH_LIGHT_DIR).multiplyScalar(40);
    lr.add(rim, rim.target);
    const hemi = new THREE.HemisphereLight(0x8fb0ff, 0x3a2a20, 0.3);
    hemi.position.set(0, 1, 0);
    lr.add(hemi);
    this.headlamp = new THREE.SpotLight(0xfff2d8, 9, 14, 0.7, 0.85, 1.2);
    scene.add(this.headlamp, this.headlamp.target);
    this.toolLight = new THREE.PointLight(0xff6040, 0, 7, 1.6);
    scene.add(this.toolLight);
    this.toolLightT = 0;

    // ---------------- materials ----------------
    this.setLoad(0.42, 'Grinding space rocks…');
    await nextFrame();
    const detail = makeRockDetailTexture(this.quality === 'low' ? 256 : 512);
    detail.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy());
    this.mats = {
      terrain: createTerrainMaterial(detail, { bump: 1.6, scale: 0.22, envIntensity: 0.55 }),
      back: createTerrainMaterial(detail, { bump: 1.1, scale: 0.22, envIntensity: 0.3 }),
      dome: createTerrainMaterial(detail, { bump: 1.3, scale: 0.12, envIntensity: 0.45 }),
    };

    // ---------------- persistent actors ----------------
    this.setLoad(0.55, 'Inflating Gus…');
    await nextFrame();
    this.fx = new Effects(scene);
    this.ft = new FloatText(this.ui);
    this.pickups = new Pickups(scene);
    this.player = new Player();
    this.core = buildCore();
    this.pod = buildPod();
    this.pod.group.scale.setScalar(1.15);
    this.toolBeam = buildToolBeam();

    // ---------------- UI ----------------
    this.input = new Input(this.canvas, this.ui);
    const unlock = () => { audio.unlock(); };
    this.input.onFirstInput = unlock;
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    this.thumbs = new Thumbs();
    this.portraits = new Portraits();
    this.hud = new HUD(this.ui, this.thumbs, this.input.isTouch || (window.matchMedia && matchMedia('(pointer: coarse)').matches));
    this.hud.pauseBtn.addEventListener('click', (e) => { e.stopPropagation(); this.pause(); });
    this.dialogue = new Dialogue(this.ui, this.portraits, audio);
    this.screens = new Screens(this.ui, this);
    this.shopScene = new ShopScene(this.sky.envMap);

    // ---------------- post ----------------
    this.worldLayers = [[this.sky.scene, this.sky.camera], [scene, this.camera]];
    this.shopLayers = [[this.shopScene.scene, this.shopScene.camera]];
    this.post = new Post(r, this.worldLayers, this.quality);
    this.resize();
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.autoPause(); });
    window.addEventListener('blur', () => this.autoPause());

    // ---------------- first mission: straight into gameplay ----------------
    this.setLoad(0.7, 'Spotting an incoming asteroid…');
    await nextFrame();
    this.startMission();
    this.setLoad(0.9, 'Compiling shaders…');
    await nextFrame();
    this.warmup();
    try { r.compile(this.shopScene.scene, this.shopScene.camera); } catch (e) { /* ignore */ }
    this.setLoad(1, 'GO!');
    SDK.loadingStop();
    this.last = performance.now();
    requestAnimationFrame((t) => this.frame(t));
    await nextFrame();
    document.getElementById('loader').classList.add('gone');
    setTimeout(() => document.getElementById('loader')?.remove(), 900);
  }

  setQuality(q) {
    progress.s.settings.quality = q;
    progress.save();
  }

  warmup() {
    // make everything visible once so every shader program is compiled up-front
    const hidden = [];
    this.scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
    try { this.renderer.compile(this.scene, this.camera); this.renderer.compile(this.sky.scene, this.sky.camera); } catch (e) { console.warn(e); }
    for (const o of hidden) o.visible = false;
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.w = w; this.h = h;
    const pr = this.pr * this.resScale;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    this.post.setSize(w, h, pr);
    this.camera.aspect = w / h;
    // keep enough horizontal view on portrait screens
    this.camera.fov = w / h < 1 ? 62 : 45;
    this.zoomMul = w / h < 0.8 ? 1.15 : 1;
    this.camera.updateProjectionMatrix();
    this.fx.setScale(h * pr, this.camera.fov);
    document.body.classList.toggle('portrait', w / h < 0.9);
  }

  // ------------------------------------------------------------ missions ---
  startMission() {
    if (this.m) { this.m.dispose(); this.m = null; }
    this.photo = null;
    const level = progress.s.level;
    const seed = (Date.now() ^ (level * 7919)) >>> 0;
    this.m = new Mission(this, level, seed);
    this.mode = 'mission';
    this.post.layerPass.layers = this.worldLayers;
    this.hud.begin(this.m);
    this.hud.setVisible(true);
    this.dialogue.clear();
    this.input.tcEl.classList.add('show');
    audio.playMusic('play');
    audio.setMusicFilter(true);
    audio.setIntensity(0.25);
    this.renderer.shadowMap.needsUpdate = true;
  }

  onPlayStart() {
    SDK.gameplayStart();
    progress.s.stats.missions++;
  }

  onMissionEnd(m, result) {
    SDK.gameplayStop();
    if (!this.photo) this.photoReq = true;
    this.hud.setVisible(false);
    this.input.tcEl.classList.remove('show');
    setTimeout(async () => {
      const photo = this.photo; this.photo = null;
      this.dialogue.clear();
      const rw = m.rewards();
      audio.setMusicFilter(false);
      const res = await this.screens.results(m, rw, photo);
      if (res.action === 'revive') {
        m.revive(30);
        m.flags.photo = false; this.photo = null;
        this.hud.setVisible(true);
        this.input.tcEl.classList.add('show');
        audio.setMusicFilter(true);
        SDK.gameplayStart();
        return;
      }
      const s = progress.s;
      if (result === 'win') { s.level++; s.stats.saved++; } else s.stats.lost++;
      s.stats.blocks += m.stats.blocks; s.stats.ores += m.stats.ores; s.stats.chests += m.stats.chests; s.stats.critters += m.stats.critters; s.stats.bombs += m.stats.bombs;
      s.stats.bestCombo = Math.max(s.stats.bestCombo, Math.floor(m.bestCombo));
      progress.addMoney(res.total);
      s.stats.earned += res.total;
      progress.save(true);
      this.openShop();
    }, 60);
  }

  openShop() {
    if (this.m) { this.m.dispose(); this.m = null; }
    this.mode = 'shop';
    this.post.layerPass.layers = this.shopLayers;
    this.shopScene.refresh(progress);
    audio.playMusic('shop');
    audio.setMusicFilter(true);
    this.screens.shop(() => this.launch());
  }

  async launch() {
    if (this.launching) return;
    this.launching = true;
    this.screens.close();
    const ov = document.getElementById('transition');
    ov.querySelector('.tr-tip').textContent = pick(TIPS);
    ov.querySelector('.tr-t').textContent = `MISSION ${progress.s.level}`;
    ov.classList.add('show');
    audio.whoosh(1.2);
    await new Promise((r) => setTimeout(r, 400));
    if (progress.s.stats.missions >= 1) {
      audio.stopMusic();
      await SDK.midgameAd();
    }
    await nextFrame();
    this.startMission();
    this.warmup();
    await nextFrame();
    ov.classList.remove('show');
    this.launching = false;
  }

  pause() {
    if (this.mode !== 'mission' || this.paused || !this.m || this.m.state !== 'play') return;
    this.paused = true;
    SDK.gameplayStop();
    audio.stopAllLoops();
    audio.setMusicFilter(false);
    this.screens.pause(() => this.resume());
  }
  autoPause() { if (this.mode === 'mission' && this.m && this.m.state === 'play' && !this.adPlaying) this.pause(); }
  resume() {
    this.paused = false;
    SDK.gameplayStart();
    audio.setMusicFilter(true);
    this.last = performance.now();
  }

  fxLightAt(x, y, color, intensity) {
    this.toolLight.position.set(x, y, 1.6);
    this.toolLight.color.copy(color);
    this.toolLight.intensity = intensity;
    this.toolLightT = 0.06;
  }

  updateAim() {
    const inp = this.input, m = this.m;
    if (inp.isTouch && !inp.touch.dig) {
      // keep aim in front of the player when not touching
      const P = m.player;
      if (!this._touchAim) this._touchAim = new THREE.Vector2();
      m.aim.set(P.pos.x + P.right.x * P.side * 2 - P.up.x * 0.6, P.pos.y + P.right.y * P.side * 2 - P.up.y * 0.6);
      return;
    }
    const nx = (inp.mouse.x / this.w) * 2 - 1, ny = -(inp.mouse.y / this.h) * 2 + 1;
    const v = this._av || (this._av = new THREE.Vector3());
    v.set(nx, ny, 0.5).unproject(this.camera).sub(this.camera.position).normalize();
    const t = -this.camera.position.z / v.z;
    m.aim.set(this.camera.position.x + v.x * t, this.camera.position.y + v.y * t);
  }

  // ---------------------------------------------------------------- loop ---
  frame(now) {
    requestAnimationFrame((t) => this.frame(t));
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (!(dt > 0)) dt = 0.016;
    dt = Math.min(dt, 0.05);
    // adaptive resolution
    this.frameMs += ((dt * 1000) - this.frameMs) * 0.05;
    this.resT += dt;
    if (this.resT > 2) {
      this.resT = 0;
      if (this.frameMs > 24 && this.resScale > 0.6) { this.resScale = Math.max(0.6, this.resScale - 0.1); this.resize(); }
      else if (this.frameMs < 15 && this.resScale < 1) { this.resScale = Math.min(1, this.resScale + 0.1); this.resize(); }
    }
    const u = this.post.u;
    const inp = this.input;
    if (this.mode === 'mission' && this.m) {
      const m = this.m;
      const frozen = this.paused || this.adPlaying;
      if (!frozen) {
        if (inp.pausePressed) this.pause();
        let sdt = dt;
        if (m.hitstop > 0) { m.hitstop -= dt; sdt *= 0.12; }
        if (m.state === 'win' && m.stateT < 1.0) sdt *= 0.35;
        this.updateAim();
        m.update(sdt, inp);
        this.fx.update(sdt);
        this.hud.update(dt, m, this.camera, this.w, this.h);
        this.dialogue.update(dt);
      }
      this.rig.update(frozen ? 0 : dt);
      this.fx.faceCamera(this.camera);
      // light rig follows camera roll
      this.lightRig.position.set(this.rig.pos.x, this.rig.pos.y, 0);
      this.lightRig.rotation.z = this.rig.roll;
      this.scene.environmentRotation.set(0, 0, this.rig.roll);
      // headlamp from Gus toward the aim
      const P = m.player;
      this.headlamp.position.set(P.pos.x + P.up.x * 0.6, P.pos.y + P.up.y * 0.6, 3.2);
      this.headlamp.target.position.set(m.aim.x, m.aim.y, 0);
      this.headlamp.intensity = P.root.visible ? 9 : 0;
      this.toolLightT -= dt;
      if (this.toolLightT <= 0) this.toolLight.intensity *= Math.exp(-20 * dt);
      this.sky.update(dt, this.rig.roll, this.rig.pos, this.w / this.h);
      const up = this._up || (this._up = new THREE.Vector2());
      up.set(-Math.sin(this.rig.roll), Math.cos(this.rig.roll));
      this.ft.update(frozen ? 0 : dt, this.camera, this.w, this.h, up);
    } else if (this.mode === 'shop') {
      shared.time.value += dt;
      this.shopScene.update(dt, { x: inp.mouse.x / this.w, y: inp.mouse.y / this.h }, this.w / this.h);
      this.ft.update(dt, this.camera, this.w, this.h, new THREE.Vector2(0, 1));
    }
    // post fx decay
    u.uFlash.value *= Math.exp(-5 * dt);
    u.uChroma.value *= Math.exp(-4 * dt);
    this.post.render(dt);
    if (this.photoReq) {
      this.photoReq = false;
      try {
        // downscaled snapshot for the newspaper
        const c = this._pc || (this._pc = document.createElement('canvas'));
        c.width = 480; c.height = Math.round(480 * this.h / this.w);
        c.getContext('2d').drawImage(this.canvas, 0, 0, c.width, c.height);
        this.photo = c.toDataURL('image/jpeg', 0.8);
      } catch (e) { this.photo = null; }
    }
    inp.endFrame();
  }
}

const app = new App();
window.__app = app;
app.boot().catch((e) => {
  console.error(e);
  const t = document.querySelector('#loader .ltxt');
  if (t) t.textContent = 'Oops! Something went wrong: ' + (e && e.message ? e.message : e);
});
