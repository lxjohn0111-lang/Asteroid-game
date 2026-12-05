// ============================================================================
//  In-mission HUD: money, combo, impact timer, core HP, tool, fuel, dynamite,
//  depth meter, banners, artifact popups, tutorial hints, scanner pings.
// ============================================================================
import * as THREE from 'three';
import { ARTIFACTS, RARITY, AST_TYPES, TOOLS } from '../data.js';
import { fmtMoney, fmtTime, clamp } from '../core/util.js';

const COMBO_T = [0, 10, 25, 50, 100, 200];
const COMBO_M = [1, 1.5, 2, 3, 4, 5];
const ICON = { chest: '🧰', artifact: '⭐', tnt: '🧨', gas: '☁️', fuel: '⛽', time: '⏳', mystery: '❓', bombs: '💣' };

export class HUD {
  constructor(root, thumbs, isTouch) {
    this.thumbs = thumbs;
    this.isTouch = isTouch;
    const el = this.el = document.createElement('div');
    el.className = 'hud';
    el.innerHTML = `
      <div class="hud-tl">
        <div class="money"><span class="coin"></span><span class="money-val">$0</span></div>
        <div class="combo"><div class="combo-mult">x1</div><div class="combo-info"><div class="combo-count">0 COMBO</div><div class="combo-bar"><i></i></div></div></div>
      </div>
      <div class="hud-tc">
        <div class="timer-lbl">IMPACT IN</div>
        <div class="timer">00:00.0</div>
        <div class="ast-name"><span class="ast-tag"></span><span class="ast-nm"></span></div>
        <div class="chips"></div>
      </div>
      <div class="hud-tr">
        <button class="btn-pause" title="Pause">❚❚</button>
        <div class="corebar"><div class="corebar-lbl">CORE INTEGRITY</div><div class="corebar-bg"><i></i><b></b></div></div>
      </div>
      <div class="depth"><div class="depth-track"><div class="depth-core"></div><div class="depth-gus"></div></div><div class="depth-lbl">0m</div></div>
      <div class="hud-bc">
        <div class="toolchip"><img alt=""><div><div class="tool-nm"></div><div class="tool-lv"></div></div></div>
        <div class="bombs"><span class="bomb-ic">🧨</span><span class="bomb-n">x3</span></div>
      </div>
      <div class="fuelpop"><i></i></div>
      <div class="banner"><div class="banner-t"></div><div class="banner-s"></div></div>
      <div class="hint"></div>
      <div class="artpop"><div class="artpop-badge"></div><img alt=""><div class="artpop-name"></div><div class="artpop-rar"></div><div class="artpop-desc"></div><div class="artpop-val"></div></div>
      <div class="namecard"><div class="nc-warn">⚠ INCOMING ASTEROID ⚠</div><div class="nc-name"></div><div class="nc-type"></div><div class="nc-info"></div></div>
      <div class="scan"></div>`;
    root.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.moneyEl = q('.money-val'); this.moneyBox = q('.money');
    this.comboEl = q('.combo'); this.comboMult = q('.combo-mult'); this.comboCount = q('.combo-count'); this.comboBar = q('.combo-bar i');
    this.timerEl = q('.timer'); this.timerBox = q('.hud-tc');
    this.astTag = q('.ast-tag'); this.astNm = q('.ast-nm');
    this.chipsEl = q('.chips');
    this.coreBar = q('.corebar'); this.coreFill = q('.corebar-bg i'); this.coreGhost = q('.corebar-bg b');
    this.depthGus = q('.depth-gus'); this.depthLbl = q('.depth-lbl');
    this.toolImg = q('.toolchip img'); this.toolNm = q('.tool-nm'); this.toolLv = q('.tool-lv');
    this.bombN = q('.bomb-n'); this.bombsEl = q('.bombs');
    this.fuelPop = q('.fuelpop'); this.fuelFill = q('.fuelpop i');
    this.bannerEl = q('.banner'); this.bannerT = q('.banner-t'); this.bannerS = q('.banner-s');
    this.hintEl = q('.hint');
    this.artEl = q('.artpop');
    this.nameCard = q('.namecard');
    this.scanEl = q('.scan');
    this.pauseBtn = q('.btn-pause');
    this.shownMoney = 0;
    this.banners = []; this.bannerT0 = 0; this.bannerOn = false;
    this.artQueue = []; this.artT = 0;
    this.hintKey = null; this.hintT = 0;
    this.coreGhostV = 1;
    this.scanPool = [];
    this._v = new THREE.Vector3();
    this.lastCombo = -1;
  }

  setVisible(v) { this.el.classList.toggle('show', v); }

  begin(m) {
    this.m = m;
    this.shownMoney = 0;
    this.moneyEl.textContent = '$0';
    const t = AST_TYPES[m.type];
    this.astTag.textContent = t.name.toUpperCase();
    this.astTag.style.background = t.color;
    this.astNm.textContent = `“${m.gen.name}”`;
    this.coreBar.classList.remove('show');
    this.coreGhostV = 1;
    const tool = m.d.tool;
    this.thumbs.request('tool', tool.key, this.toolImg);
    this.toolNm.textContent = tool.name;
    const lvl = m.app.progress.s.toolLvl[m.d.toolIdx];
    this.toolLv.textContent = `TIER ${tool.tier}${lvl ? ' · ★' + lvl : ''}`;
    this.bombsChanged();
    this.banners = []; this.bannerEl.classList.remove('show'); this.bannerOn = false;
    this.artQueue = []; this.artEl.classList.remove('show');
    this.hint(null);
    this.tut = { step: m.level === 1 ? 0 : -1, t: 0 };
    // intro name card
    this.nameCard.querySelector('.nc-name').textContent = m.gen.name.toUpperCase();
    const nct = this.nameCard.querySelector('.nc-type');
    nct.textContent = `${t.name}${t.tag ? ' · ' + t.tag : ''}`; nct.style.color = t.color;
    this.nameCard.querySelector('.nc-info').innerHTML = `Asteroid ${m.gen.designation} · Mission ${m.level} · Impact in <b>${fmtTime(m.timeTotal).slice(0, 5)}</b>`;
    this.nameCard.classList.toggle('boss', m.isBoss);
    this.ncT = 0;
    this.el.classList.remove('urgent');
  }

  bombsChanged() {
    if (!this.m) return;
    this.bombN.textContent = 'x' + this.m.bombsLeft;
    this.bombsEl.classList.remove('bump'); void this.bombsEl.offsetWidth; this.bombsEl.classList.add('bump');
    this.bombsEl.classList.toggle('empty', this.m.bombsLeft <= 0);
    const tb = document.querySelector('.tc-bomb');
    if (tb) { tb.innerHTML = `💣<small>${this.m.bombsLeft}</small>`; tb.classList.toggle('empty', this.m.bombsLeft <= 0); }
  }
  pulseMoney() { this.moneyBox.classList.remove('pulse'); void this.moneyBox.offsetWidth; this.moneyBox.classList.add('pulse'); }
  flashTimer() { this.timerBox.classList.remove('bonus'); void this.timerBox.offsetWidth; this.timerBox.classList.add('bonus'); }
  showCore(v) { this.coreBar.classList.toggle('show', v); }

  banner(title, sub, color = '#fff') {
    this.banners.push({ title, sub, color });
    if (this.banners.length > 3) this.banners.shift();
  }
  artifactPopup(key, isNew, value) { this.artQueue.push({ key, isNew, value }); }

  hint(key) {
    if (key === this.hintKey) return;
    this.hintKey = key;
    const T = this.isTouch;
    const txt = {
      dig: T ? '👆 Touch & hold the rock to <b>DIG</b>' : '🖱️ Hold <b>LEFT MOUSE</b> to dig toward the cursor',
      move: T ? '🕹️ Stick to <b>WALK</b> · <b>JET</b> button to fly' : '<b>A / D</b> to walk · <b>SPACE</b> to jump · hold <b>SPACE</b> in the air to <b>JETPACK</b>',
      core: '⬇️ Dig down to the glowing <b>CORE</b> and smash it before impact!',
      bomb: T ? 'Rock too hard? Tap <b>🧨</b> to throw dynamite' : 'Rock too hard? <b>RIGHT CLICK</b> or <b>Q</b> throws dynamite!',
      loot: '✨ Ore, chests & artifacts = 💰 for upgrades at Barry\'s',
    }[key];
    if (!txt) { this.hintEl.classList.remove('show'); return; }
    this.hintEl.innerHTML = txt;
    this.hintEl.classList.add('show');
    this.hintT = 0;
  }

  _tutorial(dt, m) {
    const tut = this.tut; if (!tut || tut.step < 0 || m.state !== 'play') return;
    tut.t += dt;
    const P = m.player;
    if (tut.step === 0) { this.hint('dig'); if (m.stats.blocks >= 14) { tut.step = 1; tut.t = 0; } }
    else if (tut.step === 1) { this.hint('move'); if ((P.jetting && tut.t > 1.5) || tut.t > 9) { tut.step = 2; tut.t = 0; } }
    else if (tut.step === 2) { this.hint('loot'); if (tut.t > 5) { tut.step = 3; tut.t = 0; } }
    else if (tut.step === 3) { this.hint('core'); if (m.coreSeen || tut.t > 8) { tut.step = 4; this.hint(null); } }
    if (this.hintKey === 'bomb') { if (m.stats.bombs > 0 || this.hintT > 7) this.hint(null); }
  }

  update(dt, m, camera, w, h) {
    if (!m) return;
    this.hintT += dt;
    if (this.ncT !== null) {
      this.ncT += dt;
      if (this.ncT > 0.15 && this.ncT < 3) this.nameCard.classList.add('show');
      this.el.classList.toggle('intro', m.state === 'intro');
      if (this.ncT >= 3 || m.state !== 'intro' && this.ncT > 2.2) { this.nameCard.classList.remove('show'); this.ncT = null; this.el.classList.remove('intro'); }
    }
    this._tutorial(dt, m);
    // money count-up
    const target = m.earned;
    if (this.shownMoney !== target) {
      this.shownMoney += (target - this.shownMoney) * Math.min(1, dt * 10) + Math.sign(target - this.shownMoney) * 0.5;
      if (Math.abs(target - this.shownMoney) < 1) this.shownMoney = target;
      this.moneyEl.textContent = fmtMoney(Math.round(this.shownMoney));
    }
    // combo
    const combo = Math.floor(m.combo);
    let tier = 0; for (let i = 0; i < COMBO_T.length; i++) if (combo >= COMBO_T[i]) tier = i;
    if (combo !== this.lastCombo) {
      this.lastCombo = combo;
      this.comboCount.textContent = `${combo} COMBO`;
      this.comboMult.textContent = 'x' + COMBO_M[tier];
      this.comboEl.className = 'combo t' + tier + (combo > 0 ? ' on' : '');
      if (combo > 0) { this.comboMult.classList.remove('pop'); void this.comboMult.offsetWidth; this.comboMult.classList.add('pop'); }
    }
    this.comboBar.style.transform = `scaleX(${clamp(m.comboT / 2.6, 0, 1).toFixed(3)})`;
    this.comboEl.classList.toggle('frenzy', m.frenzy);
    // timer
    this.timerEl.textContent = fmtTime(m.timeLeft);
    const urgent = m.timeLeft < 10 && m.state === 'play';
    this.timerBox.classList.toggle('warn', m.timeLeft < 30 && !urgent);
    this.timerBox.classList.toggle('danger', urgent);
    // active effects
    const chips = [];
    if (m.events.flare) chips.push(['☀️ DIG x2', m.events.active.get('flare'), 'flare']);
    if (m.events.lowgrav) chips.push(['🪶 LOW-G', m.events.active.get('lowgrav'), 'lowg']);
    if (m.rocket > 0) chips.push(['⛽ ∞ FUEL', m.rocket, 'fuel']);
    if (m.frenzy) chips.push(['🔥 FRENZY', null, 'frenzy']);
    const html = chips.map(([t, s, c]) => `<span class="chip ${c}">${t}${s != null ? ' ' + Math.ceil(s) + 's' : ''}</span>`).join('');
    if (html !== this._chips) { this._chips = html; this.chipsEl.innerHTML = html; }
    // core
    if (m.coreSeen) {
      const f = clamp(m.coreHP / m.coreMax, 0, 1);
      this.coreFill.style.transform = `scaleX(${f.toFixed(3)})`;
      this.coreGhostV += (f - this.coreGhostV) * Math.min(1, dt * 2.5);
      this.coreGhost.style.transform = `scaleX(${this.coreGhostV.toFixed(3)})`;
    }
    // depth meter
    const P = m.player;
    const R = m.gen.R, cr = m.coreR;
    const dep = clamp(1 - (P.pos.length() - cr) / (R - cr), 0, 1);
    this.depthGus.style.top = (dep * 100).toFixed(1) + '%';
    this.depthLbl.textContent = Math.max(0, Math.round((R - P.pos.length()) * 2)) + 'm';
    // fuel bubble near player
    const showFuel = P.fuel < P.fuelMax - 0.01 && m.state === 'play';
    this.fuelPop.classList.toggle('show', showFuel);
    if (showFuel) {
      const p = this._project(P.pos.x + P.up.x * 0.4 - P.right.x * 0.85, P.pos.y + P.up.y * 0.4 - P.right.y * 0.85, 0.5, camera, w, h);
      this.fuelPop.style.transform = `translate(${p.x.toFixed(0)}px, ${p.y.toFixed(0)}px)`;
      const f = P.fuel / P.fuelMax;
      this.fuelFill.style.transform = `scaleY(${f.toFixed(3)})`;
      this.fuelPop.classList.toggle('low', f < 0.25);
    }
    // banners
    if (!this.bannerOn && this.banners.length) {
      const b = this.banners.shift();
      this.bannerT.textContent = b.title; this.bannerS.textContent = b.sub || '';
      this.bannerEl.style.setProperty('--bc', b.color);
      this.bannerEl.classList.add('show'); this.bannerOn = true; this.bannerT0 = 0;
    }
    if (this.bannerOn) { this.bannerT0 += dt; if (this.bannerT0 > 2.6) { this.bannerEl.classList.remove('show'); if (this.bannerT0 > 3.0) this.bannerOn = false; } }
    // artifact popups
    if (this.artT > 0) { this.artT -= dt; if (this.artT <= 0) this.artEl.classList.remove('show'); }
    else if (this.artQueue.length) {
      const a = this.artQueue.shift();
      const def = ARTIFACTS.find((x) => x.key === a.key);
      const rar = RARITY[def.rarity];
      this.thumbs.request('artifact', a.key, this.artEl.querySelector('img'));
      this.artEl.querySelector('.artpop-badge').textContent = a.isNew ? 'NEW ARTIFACT!' : 'DUPLICATE';
      this.artEl.querySelector('.artpop-badge').classList.toggle('dup', !a.isNew);
      this.artEl.querySelector('.artpop-name').textContent = def.name;
      const re = this.artEl.querySelector('.artpop-rar'); re.textContent = rar.name; re.style.color = rar.color;
      this.artEl.querySelector('.artpop-desc').textContent = def.desc;
      this.artEl.querySelector('.artpop-val').textContent = '+' + fmtMoney(a.value);
      this.artEl.style.setProperty('--rc', rar.color);
      this.artEl.classList.add('show');
      this.artT = 3.6;
    }
    // scanner pings
    const targets = m.scanTargets();
    while (this.scanPool.length < targets.length) { const d = document.createElement('div'); d.className = 'ping'; this.scanEl.appendChild(d); this.scanPool.push(d); }
    for (let i = 0; i < this.scanPool.length; i++) {
      const d = this.scanPool[i];
      const it = targets[i];
      if (!it) { d.style.display = 'none'; continue; }
      const p = this._project(it.pos.x, it.pos.y, 1.0, camera, w, h);
      let x = p.x, y = p.y, off = false;
      const mg = 36;
      if (x < mg || y < mg || x > w - mg || y > h - mg) { off = true; x = clamp(x, mg, w - mg); y = clamp(y, mg + 40, h - mg); }
      d.style.display = 'block';
      d.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px)`;
      d.textContent = ICON[it.kind] || '?';
      d.className = 'ping k-' + it.kind + (off ? ' off' : '');
    }
  }

  _project(x, y, z, camera, w, h) {
    const v = this._v.set(x, y, z).project(camera);
    return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h };
  }
}

export { TOOLS };
