// ============================================================================
//  Procedural audio: every sound effect + adaptive music is synthesized live.
// ============================================================================

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12); // midi -> Hz

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.externalMute = false; // CrazyGames settings / ads
    this.sfxVol = 0.8;
    this.musicVol = 0.55;
    this._last = {};
    this.music = { track: null, step: 0, nextTime: 0, intensity: 0, timer: null, bar: 0 };
    this.loops = {};
  }

  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain();
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -14; this.comp.knee.value = 10; this.comp.ratio.value = 4;
    this.comp.attack.value = 0.004; this.comp.release.value = 0.2;
    this.master.connect(this.comp); this.comp.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.connect(this.master);
    this.mus = ctx.createGain(); this.mus.connect(this.master);
    this.musFilter = ctx.createBiquadFilter(); this.musFilter.type = 'lowpass'; this.musFilter.frequency.value = 18000;
    this.musFilter.connect(this.mus);
    // shared reverb (simple feedback delay network)
    this.verb = this._makeReverb();
    this.verb.out.connect(this.master);
    // noise buffers
    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.brownBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const b = this.brownBuf.getChannelData(0); let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; b[i] = last * 3.5; }
    this._applyVolumes();
    if (this._pendingTrack) { const t = this._pendingTrack; this._pendingTrack = null; this.playMusic(t); }
  }

  _makeReverb() {
    const ctx = this.ctx;
    const input = ctx.createGain(); input.gain.value = 1;
    const out = ctx.createGain(); out.gain.value = 0.22;
    const delays = [0.0297, 0.0371, 0.0411, 0.0437];
    for (const t of delays) {
      const dl = ctx.createDelay(1); dl.delayTime.value = t * 2.2;
      const fb = ctx.createGain(); fb.gain.value = 0.62;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
      input.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(out);
    }
    return { input, out };
  }

  _applyVolumes() {
    if (!this.ctx) return;
    const m = this.muted || this.externalMute ? 0 : 1;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(m, t, 0.05);
    this.sfx.gain.value = this.sfxVol;
    this.mus.gain.value = this.musicVol * 0.55;
  }
  setMuted(v) { this.muted = v; this._applyVolumes(); }
  setExternalMute(v) { this.externalMute = v; this._applyVolumes(); }
  setSfxVolume(v) { this.sfxVol = v; this._applyVolumes(); }
  setMusicVolume(v) { this.musicVol = v; this._applyVolumes(); }

  _throttle(key, ms) {
    const now = performance.now();
    if (this._last[key] && now - this._last[key] < ms) return true;
    this._last[key] = now; return false;
  }

  // ---------- primitives ----------
  _env(g, t, a, peak, dec, sus = 0.0001) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
    g.gain.exponentialRampToValueAtTime(Math.max(sus, 0.0001), t + a + dec);
  }
  tone({ type = 'sine', f = 440, f2 = null, t = 0, a = 0.005, d = 0.2, vol = 0.3, dest = null, verb = 0, detune = 0, q = null, lp = null }) {
    if (!this.ctx) return;
    const ctx = this.ctx; const now = ctx.currentTime + t;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, now);
    if (detune) o.detune.value = detune;
    if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + a + d);
    const g = ctx.createGain(); this._env(g, now, a, vol, d);
    let node = o;
    if (lp) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; if (q) fl.Q.value = q; o.connect(fl); node = fl; }
    node.connect(g); g.connect(dest || this.sfx);
    if (verb) { const s = ctx.createGain(); s.gain.value = verb; g.connect(s); s.connect(this.verb.input); }
    o.start(now); o.stop(now + a + d + 0.05);
    o.onended = () => { o.disconnect(); g.disconnect(); };
  }
  noise({ t = 0, a = 0.002, d = 0.15, vol = 0.3, type = 'bandpass', f = 1000, f2 = null, q = 1, brown = false, dest = null, verb = 0, rate = 1 }) {
    if (!this.ctx) return;
    const ctx = this.ctx; const now = ctx.currentTime + t;
    const s = ctx.createBufferSource(); s.buffer = brown ? this.brownBuf : this.noiseBuf;
    s.playbackRate.value = rate;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, now); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + a + d);
    const g = ctx.createGain(); this._env(g, now, a, vol, d);
    s.connect(fl); fl.connect(g); g.connect(dest || this.sfx);
    if (verb) { const sv = ctx.createGain(); sv.gain.value = verb; g.connect(sv); sv.connect(this.verb.input); }
    const off = Math.random() * 1.5;
    s.start(now, off); s.stop(now + a + d + 0.05);
    s.onended = () => { s.disconnect(); fl.disconnect(); g.disconnect(); };
  }

  // ---------- game SFX ----------
  dig(matKey, power = 1) {
    if (!this.ctx || this._throttle('dig', 55)) return;
    const pr = {
      regolith: [500, 0.6, 0.12], stone: [900, 0.8, 0.1], basalt: [1100, 1.2, 0.09], ironstone: [1800, 3, 0.08],
      obsidian: [2600, 4, 0.07], crystal: [3400, 6, 0.09], neutronium: [2200, 8, 0.1], ice: [3000, 3, 0.08],
      magma: [700, 1, 0.12], scrap: [2000, 6, 0.08], goldstone: [1500, 2, 0.09],
    }[matKey] || [900, 1, 0.1];
    const v = 0.16 + Math.random() * 0.06;
    this.noise({ f: pr[0] * (0.8 + Math.random() * 0.4), q: pr[1], d: pr[2], vol: v * power });
    this.noise({ f: 220, type: 'lowpass', d: 0.07, vol: 0.12 * power, brown: true });
    if (matKey === 'crystal' || matKey === 'ice' || matKey === 'obsidian') this.tone({ type: 'sine', f: 2000 + Math.random() * 1800, d: 0.15, vol: 0.03 });
  }
  hitStone(power = 1) { // big shovel/pick impacts
    if (!this.ctx || this._throttle('hit', 60)) return;
    this.noise({ f: 700 + Math.random() * 400, q: 0.9, d: 0.16, vol: 0.28 * power });
    this.tone({ type: 'sine', f: 140, f2: 60, d: 0.12, vol: 0.25 * power });
  }
  clink() {
    if (!this.ctx || this._throttle('clink', 110)) return;
    const base = 1800 + Math.random() * 600;
    [1, 2.76, 5.4].forEach((m, i) => this.tone({ type: 'sine', f: base * m, d: 0.25 - i * 0.06, vol: 0.06 / (i + 1), verb: 0.2 }));
    this.noise({ f: 5000, q: 2, d: 0.03, vol: 0.12 });
  }
  pickup(combo = 0, big = false) {
    if (!this.ctx || this._throttle('pick', 28)) return;
    const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
    const n = 76 + scale[Math.min(scale.length - 1, Math.floor(combo / 3))];
    const f = NOTE(n);
    this.tone({ type: 'sine', f, d: 0.18, vol: big ? 0.16 : 0.1, verb: 0.25 });
    this.tone({ type: 'triangle', f: f * 2, d: 0.1, vol: 0.04 });
    if (big) { this.tone({ type: 'sine', f: f * 1.5, t: 0.06, d: 0.25, vol: 0.1, verb: 0.4 }); this.tone({ type: 'sine', f: f * 2, t: 0.12, d: 0.35, vol: 0.08, verb: 0.5 }); }
  }
  coin() {
    if (!this.ctx || this._throttle('coin', 40)) return;
    this.tone({ type: 'square', f: NOTE(83), d: 0.06, vol: 0.05, lp: 4000 });
    this.tone({ type: 'square', f: NOTE(88), t: 0.06, d: 0.18, vol: 0.05, lp: 4000 });
  }
  artifact() {
    if (!this.ctx) return;
    const seq = [72, 76, 79, 84, 88];
    seq.forEach((n, i) => this.tone({ type: 'triangle', f: NOTE(n), t: i * 0.07, d: 0.5, vol: 0.13, verb: 0.5 }));
    for (let i = 0; i < 10; i++) this.tone({ type: 'sine', f: NOTE(96 + (i % 5) * 2), t: 0.35 + i * 0.04, d: 0.2, vol: 0.03, verb: 0.6 });
    this.noise({ f: 8000, type: 'highpass', a: 0.2, d: 0.8, vol: 0.05, verb: 0.5 });
  }
  explosion(size = 1) {
    if (!this.ctx) return;
    this.noise({ type: 'lowpass', f: 2500, f2: 120, a: 0.003, d: 0.9 * size, vol: 0.55 * Math.min(1.4, size), brown: false, verb: 0.3 });
    this.noise({ type: 'lowpass', f: 400, f2: 60, a: 0.01, d: 1.4 * size, vol: 0.6, brown: true });
    this.tone({ type: 'sine', f: 90, f2: 28, a: 0.005, d: 0.8 * size, vol: 0.6 });
    this.noise({ f: 3000, q: 0.7, a: 0.001, d: 0.06, vol: 0.4 });
  }
  thud(v = 0.4) { if (!this.ctx) return; this.tone({ type: 'sine', f: 110, f2: 40, d: 0.18, vol: v }); this.noise({ type: 'lowpass', f: 500, d: 0.12, vol: v * 0.5 }); }
  jump() {
    if (!this.ctx || this._throttle('jump', 80)) return;
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain(); const t = this.ctx.currentTime;
    o.type = 'sine'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(620, t + 0.16);
    const lfo = this.ctx.createOscillator(); const lg = this.ctx.createGain(); lfo.frequency.value = 28; lg.gain.value = 40;
    lfo.connect(lg); lg.connect(o.frequency);
    this._env(g, t, 0.005, 0.16, 0.2); o.connect(g); g.connect(this.sfx);
    o.start(t); lfo.start(t); o.stop(t + 0.25); lfo.stop(t + 0.25);
    o.onended = () => { o.disconnect(); g.disconnect(); lfo.disconnect(); lg.disconnect(); };
  }
  land(v = 1) {
    if (!this.ctx || this._throttle('land', 120)) return;
    this.noise({ type: 'lowpass', f: 900, f2: 200, d: 0.12, vol: 0.18 * v, brown: true });
    this.tone({ type: 'sine', f: 180, f2: 90, d: 0.1, vol: 0.12 * v });
  }
  squish() { if (!this.ctx || this._throttle('squish', 90)) return; this.tone({ type: 'sine', f: 300, f2: 120, d: 0.12, vol: 0.12 }); this.noise({ f: 600, q: 3, d: 0.08, vol: 0.08 }); }
  squeak(pitch = 1) {
    if (!this.ctx || this._throttle('squeak', 70)) return;
    this.tone({ type: 'square', f: 900 * pitch, f2: 1500 * pitch, d: 0.08, vol: 0.05, lp: 3000 });
    this.tone({ type: 'square', f: 1300 * pitch, f2: 800 * pitch, t: 0.08, d: 0.08, vol: 0.05, lp: 3000 });
  }
  pop() {
    if (!this.ctx) return;
    this.tone({ type: 'sine', f: 600, f2: 1800, d: 0.06, vol: 0.2 });
    this.noise({ f: 2000, q: 1, d: 0.12, vol: 0.2 });
    for (let i = 0; i < 6; i++) this.tone({ type: 'triangle', f: NOTE(84 + i * 2), t: 0.05 + i * 0.03, d: 0.15, vol: 0.05, verb: 0.3 });
  }
  click() { if (!this.ctx) return; this.tone({ type: 'triangle', f: 1400, d: 0.04, vol: 0.08 }); }
  hover() { if (!this.ctx || this._throttle('hover', 50)) return; this.tone({ type: 'sine', f: 2200, d: 0.03, vol: 0.03 }); }
  buy() {
    if (!this.ctx) return;
    this.noise({ f: 6000, q: 1, d: 0.08, vol: 0.15 });
    [88, 91, 96].forEach((n, i) => this.tone({ type: 'triangle', f: NOTE(n), t: 0.05 + i * 0.06, d: 0.4, vol: 0.1, verb: 0.4 }));
    this.tone({ type: 'sine', f: 120, f2: 60, d: 0.15, vol: 0.2 });
  }
  error() { if (!this.ctx) return; this.tone({ type: 'square', f: 160, d: 0.18, vol: 0.06, lp: 900 }); this.tone({ type: 'square', f: 120, t: 0.12, d: 0.2, vol: 0.06, lp: 900 }); }
  alarm() {
    if (!this.ctx || this._throttle('alarm', 900)) return;
    this.tone({ type: 'sawtooth', f: 660, f2: 880, a: 0.02, d: 0.35, vol: 0.06, lp: 2400 });
    this.tone({ type: 'sawtooth', f: 880, f2: 660, t: 0.38, a: 0.02, d: 0.35, vol: 0.06, lp: 2400 });
  }
  tick() { if (!this.ctx) return; this.tone({ type: 'square', f: 1800, d: 0.025, vol: 0.04, lp: 5000 }); }
  coreHit() {
    if (!this.ctx || this._throttle('core', 90)) return;
    this.tone({ type: 'sawtooth', f: 70, f2: 45, d: 0.25, vol: 0.18, lp: 600 });
    this.tone({ type: 'sine', f: 900 + Math.random() * 300, d: 0.2, vol: 0.05, verb: 0.4 });
    this.noise({ f: 3500, q: 4, d: 0.06, vol: 0.1 });
  }
  shatter() {
    if (!this.ctx) return;
    this.explosion(2.2);
    for (let i = 0; i < 18; i++) this.tone({ type: 'sine', f: 1500 + Math.random() * 4000, t: 0.05 + Math.random() * 0.8, d: 0.3, vol: 0.04, verb: 0.6 });
    this.noise({ type: 'highpass', f: 3000, a: 0.01, d: 1.8, vol: 0.18, verb: 0.6 });
  }
  whoosh(v = 1) { if (!this.ctx) return; this.noise({ type: 'bandpass', f: 400, f2: 3000, q: 1.2, a: 0.15, d: 0.45, vol: 0.2 * v }); }
  beep() { if (!this.ctx) return; this.tone({ type: 'square', f: 1200, d: 0.05, vol: 0.04, lp: 4000 }); this.tone({ type: 'square', f: 1600, t: 0.07, d: 0.05, vol: 0.04, lp: 4000 }); }
  fuse() { if (!this.ctx || this._throttle('fuse', 70)) return; this.noise({ f: 5000, q: 2, d: 0.06, vol: 0.06 }); }
  laserPew() { if (!this.ctx || this._throttle('pew', 60)) return; this.tone({ type: 'square', f: 1800, f2: 300, d: 0.14, vol: 0.05, lp: 3500 }); }
  meteorFall() { if (!this.ctx) return; this.noise({ type: 'bandpass', f: 3000, f2: 300, q: 2, a: 0.3, d: 0.6, vol: 0.12 }); }
  fanfareWin() {
    if (!this.ctx) return;
    const seq = [[67, 0], [72, 0.12], [76, 0.24], [79, 0.36], [84, 0.55], [79, 0.75], [84, 0.88]];
    seq.forEach(([n, t]) => { this.tone({ type: 'sawtooth', f: NOTE(n), t, d: 0.45, vol: 0.07, lp: 2800, verb: 0.4 }); this.tone({ type: 'square', f: NOTE(n - 12), t, d: 0.4, vol: 0.04, lp: 1500 }); });
    [60, 64, 67, 72].forEach((n) => this.tone({ type: 'triangle', f: NOTE(n), t: 0.88, a: 0.05, d: 1.6, vol: 0.06, verb: 0.6 }));
  }
  sadTrombone() {
    if (!this.ctx) return;
    const seq = [[62, 0, 0.35], [61, 0.42, 0.35], [60, 0.84, 0.35], [59, 1.26, 1.3]];
    for (const [n, t, d] of seq) {
      const ctx = this.ctx; const now = ctx.currentTime + t;
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = NOTE(n - 12);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 3;
      const g = ctx.createGain(); this._env(g, now, 0.04, 0.12, d);
      if (d > 1) { const l = ctx.createOscillator(); const lg = ctx.createGain(); l.frequency.value = 6; lg.gain.value = 6; l.connect(lg); lg.connect(o.frequency); l.start(now); l.stop(now + d + 0.1); }
      o.connect(lp); lp.connect(g); g.connect(this.sfx); o.start(now); o.stop(now + d + 0.1);
    }
  }
  voice(speaker) { // gibberish syllable
    if (!this.ctx || this._throttle('voice', 62)) return;
    const base = { cmd: 150, doc: 260, barry: 190, gus: 380 }[speaker] || 220;
    const f = base * Math.pow(2, (Math.random() * 7 - 3) / 12);
    const ctx = this.ctx; const now = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = speaker === 'doc' ? 'triangle' : 'square';
    o.frequency.setValueAtTime(f, now); o.frequency.linearRampToValueAtTime(f * (0.9 + Math.random() * 0.25), now + 0.07);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700 + Math.random() * 1400; bp.Q.value = 2.5;
    const g = ctx.createGain(); this._env(g, now, 0.008, 0.11, 0.07);
    o.connect(bp); bp.connect(g); g.connect(this.sfx); o.start(now); o.stop(now + 0.1);
    o.onended = () => { o.disconnect(); bp.disconnect(); g.disconnect(); };
  }

  whaleSong() { // long, mournful, funny moan
    if (!this.ctx) return;
    const ctx = this.ctx; const now = ctx.currentTime;
    const notes = [[0, 220, 160, 1.6], [1.5, 180, 260, 1.4], [3.0, 260, 140, 2.0]];
    for (const [t, f0, f1, d] of notes) {
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(f0, now + t); o.frequency.exponentialRampToValueAtTime(f1, now + t + d);
      const v = ctx.createOscillator(); v.frequency.value = 5; const vg = ctx.createGain(); vg.gain.value = 8; v.connect(vg); vg.connect(o.frequency);
      const g = ctx.createGain(); this._env(g, now + t, 0.3, 0.14, d);
      o.connect(g); g.connect(this.sfx); if (this.verb) g.connect(this.verb.input);
      o.start(now + t); v.start(now + t); o.stop(now + t + d + 0.2); v.stop(now + t + d + 0.2);
    }
  }

  // ---------- continuous loops (jetpack, beam, drill) ----------
  loop(name, on, intensity = 1) {
    if (!this.ctx) return;
    let L = this.loops[name];
    if (!L && on) {
      const ctx = this.ctx;
      const g = ctx.createGain(); g.gain.value = 0; g.connect(this.sfx);
      L = { g, nodes: [] };
      if (name === 'jet') {
        const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.7;
        const f2 = ctx.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = 2200;
        s.connect(f); f.connect(f2); f2.connect(g); s.start();
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 55; const og = ctx.createGain(); og.gain.value = 0.15;
        const ol = ctx.createBiquadFilter(); ol.type = 'lowpass'; ol.frequency.value = 200;
        o.connect(ol); ol.connect(og); og.connect(g); o.start();
        L.nodes.push(s, o); L.filter = f; L.vol = 0.32;
      } else if (name === 'beam') {
        const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 110;
        const o2 = ctx.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = 110.7 * 2;
        const lfo = ctx.createOscillator(); lfo.frequency.value = 9; const lg = ctx.createGain(); lg.gain.value = 300;
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1400; f.Q.value = 6;
        lfo.connect(lg); lg.connect(f.frequency);
        o1.connect(f); o2.connect(f); f.connect(g); o1.start(); o2.start(); lfo.start();
        const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
        const nf = ctx.createBiquadFilter(); nf.type = 'highpass'; nf.frequency.value = 4000; const ng = ctx.createGain(); ng.gain.value = 0.35;
        s.connect(nf); nf.connect(ng); ng.connect(g); s.start();
        L.nodes.push(o1, o2, lfo, s); L.filter = f; L.vol = 0.12; L.osc = [o1, o2];
      } else if (name === 'drill') {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 95;
        const lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 24; const lg = ctx.createGain(); lg.gain.value = 0.5;
        const am = ctx.createGain(); am.gain.value = 0.5; lfo.connect(lg); lg.connect(am.gain);
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1200;
        o.connect(f); f.connect(am); am.connect(g); o.start(); lfo.start();
        const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
        const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1800; nf.Q.value = 1; const ng = ctx.createGain(); ng.gain.value = 0.6;
        s.connect(nf); nf.connect(ng); ng.connect(am); s.start();
        L.nodes.push(o, lfo, s); L.filter = f; L.vol = 0.16; L.osc = [o]; L.lfo = lfo;
      } else if (name === 'hole') {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 48;
        const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 96.5;
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
        o.connect(f); o2.connect(f); f.connect(g); o.start(); o2.start();
        const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true; s.playbackRate.value = 0.4;
        const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 500; nf.Q.value = 2;
        s.connect(nf); nf.connect(g); s.start();
        L.nodes.push(o, o2, s); L.filter = f; L.vol = 0.3;
      } else if (name === 'alarm') {
        const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 600;
        const lfo = ctx.createOscillator(); lfo.frequency.value = 2.2; const lg = ctx.createGain(); lg.gain.value = 180;
        lfo.connect(lg); lg.connect(o.frequency);
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500;
        o.connect(f); f.connect(g); o.start(); lfo.start();
        L.nodes.push(o, lfo); L.vol = 0.025;
      }
      this.loops[name] = L;
    }
    if (!L) return;
    const t = this.ctx.currentTime;
    const target = on ? L.vol * intensity : 0;
    L.g.gain.setTargetAtTime(target, t, on ? 0.03 : 0.08);
    if (L.filter && name === 'jet') L.filter.frequency.setTargetAtTime(500 + 900 * intensity, t, 0.05);
    if (L.osc && name === 'drill') L.osc[0].frequency.setTargetAtTime(80 + intensity * 40, t, 0.05);
  }
  stopAllLoops() { for (const k in this.loops) this.loop(k, false); }

  // ---------- adaptive music ----------
  playMusic(track) {
    if (!this.ctx) { this._pendingTrack = track; return; }
    if (this.music.track === track) return;
    this.music.track = track;
    this.music.step = 0; this.music.bar = 0;
    this.music.nextTime = this.ctx.currentTime + 0.1;
    if (!this.music.timer) this.music.timer = setInterval(() => this._schedule(), 25);
  }
  stopMusic() { this.music.track = null; }
  setIntensity(v) { this.music.intensity = Math.max(0, Math.min(1, v)); }
  setMusicFilter(open) { if (!this.ctx) return; this.musFilter.frequency.setTargetAtTime(open ? 18000 : 700, this.ctx.currentTime, 0.3); }

  _schedule() {
    if (!this.ctx || !this.music.track) return;
    const m = this.music;
    const track = m.track;
    const bpm = track === 'shop' ? 92 : track === 'menu' ? 84 : 112 + m.intensity * 22;
    const stepDur = 60 / bpm / 4;
    while (m.nextTime < this.ctx.currentTime + 0.12) {
      if (track === 'shop') this._stepShop(m.step, m.nextTime, stepDur);
      else this._stepPlay(m.step, m.nextTime, stepDur, track === 'menu' ? 0.05 : m.intensity);
      m.step++;
      if (m.step % 16 === 0) m.bar++;
      m.nextTime += stepDur;
    }
  }
  _mtone(type, f, time, dur, vol, lp = 0, attack = 0.005, dest = null, verb = 0) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vol, time + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    let n = o;
    if (lp) { const f2 = ctx.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = lp; o.connect(f2); n = f2; }
    n.connect(g); g.connect(dest || this.musFilter);
    if (verb) { const s = ctx.createGain(); s.gain.value = verb; g.connect(s); s.connect(this.verb.input); }
    o.start(time); o.stop(time + dur + 0.02);
    o.onended = () => { o.disconnect(); g.disconnect(); };
  }
  _mkick(time, vol = 0.5) {
    const ctx = this.ctx; const o = ctx.createOscillator(); const g = ctx.createGain();
    o.frequency.setValueAtTime(150, time); o.frequency.exponentialRampToValueAtTime(42, time + 0.12);
    g.gain.setValueAtTime(vol, time); g.gain.exponentialRampToValueAtTime(0.0001, time + 0.3);
    o.connect(g); g.connect(this.musFilter); o.start(time); o.stop(time + 0.32);
    o.onended = () => { o.disconnect(); g.disconnect(); };
  }
  _mnoise(time, dur, vol, f, type = 'highpass', q = 0.8) {
    const ctx = this.ctx; const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, time); g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    s.connect(fl); fl.connect(g); g.connect(this.musFilter); s.start(time, Math.random()); s.stop(time + dur + 0.02);
    s.onended = () => { s.disconnect(); fl.disconnect(); g.disconnect(); };
  }
  _stepPlay(step, time, sd, I) {
    // A minor: Am - F - C - G   (with occasional Dm)
    const prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]];
    const bar = this.music.bar % prog.length;
    const ch = prog[bar];
    const s16 = step % 16;
    // pad at bar start
    if (s16 === 0) {
      for (const n of ch) {
        this._mtone('sawtooth', NOTE(n), time, sd * 16, 0.022, 900 + I * 1400, 0.35, null, 0.3);
        this._mtone('sawtooth', NOTE(n) * 1.005, time, sd * 16, 0.018, 900 + I * 1400, 0.35);
      }
    }
    // bass
    const root = ch[0] - 24;
    const bpat = I > 0.55 ? [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1] : [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0];
    if (bpat[s16]) {
      const oct = s16 % 4 === 2 && I > 0.4 ? 12 : 0;
      this._mtone('sawtooth', NOTE(root + oct), time, sd * 1.6, 0.1, 300 + I * 900, 0.004);
      this._mtone('sine', NOTE(root), time, sd * 1.8, 0.12);
    }
    // arpeggio
    if (I > 0.18) {
      const arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[0] + 24, ch[2] + 12, ch[1] + 12, ch[2] + 12];
      if (s16 % (I > 0.6 ? 1 : 2) === 0) this._mtone('square', NOTE(arp[(step >> (I > 0.6 ? 0 : 1)) % 8]), time, sd * 1.4, 0.022, 2200 + I * 2500, 0.003, null, 0.25);
    }
    // drums
    if (I > 0.1 && (s16 % 4 === 0) && (I > 0.3 || s16 % 8 === 0)) this._mkick(time, 0.45);
    if (I > 0.4 && s16 % 4 === 2) this._mnoise(time, 0.05, 0.05, 7000);
    if (I > 0.75 && s16 % 2 === 1) this._mnoise(time, 0.03, 0.03, 9000);
    if (I > 0.5 && (s16 === 4 || s16 === 12)) { this._mnoise(time, 0.16, 0.12, 1800, 'bandpass', 0.9); this._mtone('triangle', 190, time, 0.08, 0.06); }
    // high tension lead stabs
    if (I > 0.85 && s16 === 0 && this.music.bar % 2 === 0) this._mtone('sawtooth', NOTE(ch[0] + 24), time, sd * 6, 0.03, 3000, 0.01, null, 0.4);
  }
  _stepShop(step, time, sd) {
    // Lounge: Dm7 - G7 - Cmaj7 - A7
    const prog = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 61, 64, 67]];
    const bar = this.music.bar % 4;
    const ch = prog[bar];
    const s16 = step % 16;
    if (s16 === 0 || s16 === 10) for (const n of ch) { this._mtone('sine', NOTE(n), time, sd * 7, 0.035, 0, 0.01, null, 0.35); this._mtone('triangle', NOTE(n + 12), time, sd * 3, 0.008); }
    const walk = [0, 4, 7, 9];
    if (s16 % 4 === 0) this._mtone('triangle', NOTE(ch[0] - 24 + walk[s16 / 4]), time, sd * 3.5, 0.13, 900);
    if (s16 % 4 === 2) this._mnoise(time, 0.06, 0.03, 6000);
    if (s16 === 0 || s16 === 8) this._mkick(time, 0.18);
    if (s16 % 8 === 4) this._mnoise(time, 0.2, 0.035, 2500, 'bandpass', 0.6);
    // vibraphone melody
    const mel = [0, -1, 2, -1, 1, -1, 3, 2, -1, 1, -1, 0, -1, 2, -1, -1];
    if (mel[s16] >= 0 && (this.music.bar % 2 === 1)) this._mtone('sine', NOTE(ch[mel[s16]] + 12), time, sd * 2.5, 0.05, 0, 0.004, null, 0.4);
  }
}

export const audio = new AudioEngine();
