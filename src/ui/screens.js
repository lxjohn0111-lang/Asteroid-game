// ============================================================================
//  Menus that appear after a mission: results newspaper, Barry's shop
//  (tools / gear / helpers / museum), pause & settings.
// ============================================================================
import { TOOLS, UPGRADES, ARTIFACTS, ARTIFACT_SETS, RARITY, MATS, LINES, HEADLINES_WIN, HEADLINES_LOSE, TIPS, TOOL_LEVEL_MAX, toolStats } from '../data.js';
import { missionParams } from '../world/asteroidGen.js';
import { fmtMoney, pick, clamp } from '../core/util.js';

const TIER_NAMES = ['', 'Regolith', 'Stone', 'Basalt', 'Ironstone', 'Obsidian', 'Crystal', 'Neutronium', 'Anything'];
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };

export class Screens {
  constructor(root, app) {
    this.app = app;
    this.root = root;
    this.thumbs = app.thumbs;
    this.audio = app.audio;
    this.cur = null;
  }

  _open(el) {
    this.close();
    this.cur = el;
    this.root.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    el.querySelectorAll('button').forEach((b) => b.addEventListener('pointerenter', () => this.audio.hover()));
  }
  close() {
    if (!this.cur) return;
    const el = this.cur; this.cur = null;
    el.classList.remove('show');
    setTimeout(() => el.remove(), 350);
  }

  // ------------------------------------------------------------- results ---
  results(m, rw, photo) {
    return new Promise((resolve) => {
      const win = m.result === 'win';
      const el = h('div', 'screen results ' + (win ? 'win' : 'lose'));
      const headline = pick(win ? HEADLINES_WIN : HEADLINES_LOSE).replace('{name}', m.gen.name.toUpperCase());
      const date = new Date();
      const arts = m.stats.artifacts;
      el.innerHTML = `
        <div class="paper">
          <div class="paper-mast"><span>THE DAILY WOBBLE</span><small>${date.toDateString()} · Vol. ${m.level} · 2¢</small></div>
          <div class="paper-head">${headline}</div>
          <div class="paper-photo"><img alt=""><div class="paper-cap">${win ? `Gus, 0.86m, pictured moments after cancelling asteroid “${m.gen.name}”.` : `Earth, pictured being fine, honestly, it's fine.`}</div></div>
          <div class="paper-cols"><p>${win ? 'In a stunning display of wobbling, local jelly Gus dug straight through the heart of the incoming asteroid and smashed its core into gravel. Experts are calling it "extremely crunchy".' : 'Despite heroic digging, the asteroid made contact with Earth at approximately way too fast. Officials have applied a band-aid and recommend everyone simply walks it off.'}</p><p>${pick(TIPS)}</p></div>
        </div>
        <div class="res-panel">
          <div class="res-title">${win ? 'EARTH SAVED!' : 'IMPACT!'}</div>
          <div class="res-sub">Mission ${m.level} · ${m.gen.name}</div>
          <div class="res-rows">
            <div class="row"><span>Loot collected</span><b data-v="${rw.loot}">$0</b></div>
            ${win ? `<div class="row"><span>Planet-saved bonus</span><b data-v="${rw.bonus}">$0</b></div><div class="row"><span>Time bonus (${Math.ceil(m.timeLeft)}s left)</span><b data-v="${rw.timeBonus}">$0</b></div>` : '<div class="row dim"><span>Planet-saved bonus</span><b>—</b></div>'}
          </div>
          <div class="res-stats">
            <div><b>${m.stats.ores}</b><span>ores</span></div><div><b>${m.stats.blocks}</b><span>blocks</span></div><div><b>${Math.floor(m.bestCombo)}</b><span>best combo</span></div><div><b>${m.stats.chests}</b><span>chests</span></div>
          </div>
          ${arts.length ? `<div class="res-arts">${arts.map(() => '<img alt="">').join('')}</div>` : ''}
          <div class="res-total"><span>TOTAL</span><b class="total-v">$0</b></div>
          <div class="res-btns">
            ${win ? `<button class="btn ad btn-double">📺 DOUBLE LOOT <small>+${fmtMoney(rw.loot)}</small></button>` : (m.revived ? '' : `<button class="btn ad btn-revive">📺 REWIND TIME <small>+30 seconds</small></button>`)}
            <button class="btn primary btn-go">${win ? 'COLLECT & SHOP ▶' : 'KEEP LOOT & RETREAT ▶'}</button>
          </div>
        </div>`;
      this._open(el);
      if (photo) el.querySelector('.paper-photo img').src = photo; else el.querySelector('.paper-photo').classList.add('nophoto');
      arts.forEach((k, i) => this.thumbs.request('artifact', k, el.querySelectorAll('.res-arts img')[i]));
      // count-up animation
      let total = rw.total;
      const totalEl = el.querySelector('.total-v');
      const rows = [...el.querySelectorAll('.res-rows b[data-v]')];
      let tt = 0; const dur = 1.1;
      const tick = () => {
        tt += 1 / 60;
        const k = clamp(tt / dur, 0, 1);
        const e = 1 - Math.pow(1 - k, 3);
        rows.forEach((r) => { r.textContent = fmtMoney(Math.round(+r.dataset.v * e)); });
        totalEl.textContent = fmtMoney(Math.round(total * e));
        if (Math.random() < 0.4 && k < 1) this.audio.tick();
        if (k < 1 && this.cur === el) requestAnimationFrame(tick); else { totalEl.textContent = fmtMoney(total); if (this.cur === el) this.audio.coin(); }
      };
      setTimeout(() => requestAnimationFrame(tick), 450);
      const dbl = el.querySelector('.btn-double');
      if (dbl) dbl.onclick = async () => {
        this.audio.click();
        dbl.disabled = true; dbl.classList.add('wait');
        const ok = await this.app.sdk.rewardedAd();
        dbl.classList.remove('wait');
        if (ok) {
          total += rw.loot; rw.doubled = true;
          totalEl.textContent = fmtMoney(total); totalEl.classList.add('doubled');
          dbl.innerHTML = '✔ DOUBLED!'; this.audio.buy();
        } else { dbl.disabled = false; dbl.innerHTML = '📺 Ad unavailable — try again'; this.audio.error(); }
      };
      const rev = el.querySelector('.btn-revive');
      if (rev) rev.onclick = async () => {
        this.audio.click();
        rev.disabled = true; rev.classList.add('wait');
        const ok = await this.app.sdk.rewardedAd();
        rev.classList.remove('wait');
        if (ok) { this.close(); resolve({ action: 'revive' }); }
        else { rev.disabled = false; rev.innerHTML = '📺 Ad unavailable — try again'; this.audio.error(); }
      };
      el.querySelector('.btn-go').onclick = () => { this.audio.click(); this.close(); resolve({ action: 'continue', total }); };
    });
  }

  // ---------------------------------------------------------------- shop ---
  shop(onLaunch) {
    const app = this.app, prog = app.progress;
    const el = h('div', 'screen shop');
    el.innerHTML = `
      <div class="barry-bubble"></div>
      <div class="shop-panel">
        <div class="shop-head"><div class="shop-title"><span>BARRY'S</span> BARGAIN BUNKER</div><div class="shop-money"><span class="coin"></span><b>$0</b></div></div>
        <div class="tabs">
          <button data-tab="tools">⛏️ TOOLS</button><button data-tab="gear">🎒 GEAR</button><button data-tab="helpers">🛰️ HELPERS</button><button data-tab="museum">🏛️ MUSEUM <small class="mcount"></small></button>
        </div>
        <div class="tab-body"></div>
        <div class="shop-foot">
          <div class="next-info"></div>
          <button class="btn primary btn-launch">LAUNCH ▶</button>
        </div>
      </div>
      <button class="btn-settings" title="Settings">⚙️</button>`;
    this._open(el);
    this.shopEl = el;
    const body = el.querySelector('.tab-body');
    const moneyEl = el.querySelector('.shop-money b');
    const bubble = el.querySelector('.barry-bubble');
    let tab = 'tools';
    const say = (key) => {
      const l = pick(LINES[key]);
      bubble.textContent = l[1];
      bubble.classList.remove('show'); void bubble.offsetWidth; bubble.classList.add('show');
      app.shopScene.talk(1.5);
      for (let i = 0; i < 6; i++) setTimeout(() => this.audio.voice('barry'), i * 90);
      clearTimeout(this._bubT); this._bubT = setTimeout(() => bubble.classList.remove('show'), 4200);
    };
    const refreshMoney = () => { moneyEl.textContent = fmtMoney(prog.money); };
    const next = () => {
      const L = prog.s.level, P = missionParams(L);
      const tool = TOOLS[prog.s.tool];
      const warn = P.maxTier > tool.tier;
      el.querySelector('.next-info').innerHTML = `<div class="ni-1">NEXT: <b>MISSION ${L}</b>${P.isBoss ? ' <span class="boss">⚠ BOSS</span>' : ''}</div><div class="ni-2">Hardest rock: <b class="${warn ? 'bad' : 'ok'}">${TIER_NAMES[P.maxTier]} (Tier ${P.maxTier})</b> · Your tool: Tier ${tool.tier}${warn ? ' — bring dynamite!' : ''}</div>`;
      el.querySelector('.mcount').textContent = `${prog.collectionCount()}/${ARTIFACTS.length}`;
    };
    const buy = (ok) => {
      if (ok) { this.audio.buy(); say('buy'); app.shopScene.happy(); prog.save(); app.shopScene.refresh(prog); }
      else { this.audio.error(); say('broke'); app.shopScene.sad(); }
      refreshMoney(); render(); next();
    };
    const render = () => {
      el.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
      body.innerHTML = '';
      body.scrollTop = 0;
      if (tab === 'tools') this._tools(body, buy);
      else if (tab === 'gear') this._ups(body, ['speed', 'fuel', 'thrust', 'magnet', 'bombs', 'bombPower', 'haggle', 'chrono', 'luck', 'scanner'], buy);
      else if (tab === 'helpers') this._ups(body, ['sats', 'satPower', 'drone'], buy);
      else this._museum(body);
    };
    el.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => { this.audio.click(); tab = b.dataset.tab; render(); });
    el.querySelector('.btn-launch').onclick = () => { this.audio.click(); onLaunch(); };
    el.querySelector('.btn-settings').onclick = () => { this.audio.click(); this.settings(); };
    refreshMoney(); render(); next();
    setTimeout(() => say('shop'), 500);
    this._shopRefresh = () => { refreshMoney(); render(); next(); };
  }

  _tools(body, buy) {
    const prog = this.app.progress;
    TOOLS.forEach((t, i) => {
      const owned = prog.s.toolsOwned[i];
      const cur = prog.s.tool === i;
      const lvl = prog.s.toolLvl[i];
      const st = toolStats(i, lvl);
      const locked = !owned && i > 0 && !prog.s.toolsOwned[i - 1];
      const card = h('div', 'card tool' + (cur ? ' cur' : '') + (locked ? ' locked' : ''));
      const maxDps = TOOLS[TOOLS.length - 1].dps * 2.4;
      card.innerHTML = `
        <div class="thumb"><img alt=""></div>
        <div class="info">
          <div class="nm">${t.name} <span class="tier">TIER ${t.tier}</span>${lvl ? `<span class="stars">${'★'.repeat(lvl)}</span>` : ''}</div>
          <div class="desc">${t.desc}</div>
          <div class="statbars"><div><span>POWER</span><i style="--v:${Math.min(1, Math.log(1 + st.dps) / Math.log(1 + maxDps)).toFixed(3)}"></i></div><div><span>RANGE</span><i style="--v:${(st.range / 7.5).toFixed(3)}"></i></div><div><span>SIZE</span><i style="--v:${(st.radius / 3).toFixed(3)}"></i></div></div>
          <div class="digs">Digs up to <b>${TIER_NAMES[Math.min(8, t.tier)]}</b> at full speed</div>
        </div>
        <div class="act"></div>`;
      this.thumbs.request('tool', t.key, card.querySelector('img'));
      const act = card.querySelector('.act');
      if (!owned) {
        const b = h('button', 'btn buy' + (prog.money >= t.price ? '' : ' poor'), locked ? '🔒 ' + fmtMoney(t.price) : 'BUY ' + fmtMoney(t.price));
        b.disabled = locked;
        b.onclick = () => buy(prog.buyTool(i));
        act.appendChild(b);
      } else {
        const e = h('button', 'btn ' + (cur ? 'equipped' : 'equip'), cur ? '✔ EQUIPPED' : 'EQUIP');
        e.onclick = () => { if (!cur) { prog.buyTool(i); this.audio.click(); this.app.shopScene.refresh(prog); prog.save(); this._shopRefresh(); } };
        act.appendChild(e);
        if (lvl < TOOL_LEVEL_MAX) {
          const c = prog.toolUpCost(i);
          const s = h('button', 'btn up' + (prog.money >= c ? '' : ' poor'), `SHARPEN ★${lvl + 1}<small>${fmtMoney(c)}</small>`);
          s.onclick = () => buy(prog.upgradeTool(i));
          act.appendChild(s);
        } else act.appendChild(h('div', 'maxed', 'MAX ★'));
      }
      body.appendChild(card);
    });
  }

  _ups(body, keys, buy) {
    const prog = this.app.progress;
    for (const k of keys) {
      const u = UPGRADES[k];
      const lvl = prog.upLevel(k);
      const max = lvl >= u.max;
      const c = prog.upCost(k);
      const card = h('div', 'card up');
      card.innerHTML = `
        <div class="icon">${u.icon}</div>
        <div class="info">
          <div class="nm">${u.name}</div>
          <div class="desc">${u.desc}</div>
          <div class="pips">${Array.from({ length: u.max }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}</div>
          <div class="fx">${u.fx(lvl)}${max ? '' : ` <span class="arrow">→</span> <b>${u.fx(lvl + 1)}</b>`}</div>
        </div>
        <div class="act"></div>`;
      const act = card.querySelector('.act');
      if (max) act.appendChild(h('div', 'maxed', 'MAXED'));
      else { const b = h('button', 'btn buy' + (prog.money >= c ? '' : ' poor'), 'BUY ' + fmtMoney(c)); b.onclick = () => buy(prog.buyUpgrade(k)); act.appendChild(b); }
      body.appendChild(card);
    }
  }

  _museum(body) {
    const prog = this.app.progress;
    const done = prog.completedSets();
    for (const set of ARTIFACT_SETS) {
      const sp = prog.setProgress(set.key);
      const sec = h('div', 'mset' + (done.includes(set.key) ? ' done' : ''));
      sec.style.setProperty('--sc', set.color);
      sec.innerHTML = `<div class="mset-head"><b>${set.name}</b><span>${sp.have}/${sp.total}</span><em>${done.includes(set.key) ? '✔ ' : '🔒 '}${set.bonus}</em></div><div class="mgrid"></div>`;
      const grid = sec.querySelector('.mgrid');
      for (const a of ARTIFACTS.filter((x) => x.set === set.key)) {
        const have = prog.hasArtifact(a.key);
        const cell = h('div', 'mcell' + (have ? ' have' : ''));
        cell.style.setProperty('--rc', RARITY[a.rarity].color);
        cell.innerHTML = have ? `<img alt=""><div class="mn">${a.name}</div>${prog.s.artifacts[a.key] > 1 ? `<span class="cnt">x${prog.s.artifacts[a.key]}</span>` : ''}` : `<div class="unk">?</div><div class="mn">${RARITY[a.rarity].name}</div>`;
        if (have) { this.thumbs.request('artifact', a.key, cell.querySelector('img')); cell.title = `${a.name} (${RARITY[a.rarity].name})\n${a.desc}`; }
        cell.onclick = () => { if (!have) return; this.audio.click(); this._artInfo(a); };
        grid.appendChild(cell);
      }
      body.appendChild(sec);
    }
  }

  _artInfo(a) {
    const box = h('div', 'artinfo');
    box.innerHTML = `<div class="ai-card" style="--rc:${RARITY[a.rarity].color}"><img alt=""><div class="ai-nm">${a.name}</div><div class="ai-r">${RARITY[a.rarity].name}</div><div class="ai-d">${a.desc}</div><button class="btn">NICE</button></div>`;
    this.thumbs.request('artifact', a.key, box.querySelector('img'));
    box.onclick = () => box.remove();
    (this.shopEl || this.root).appendChild(box);
  }

  // --------------------------------------------------------------- pause ---
  pause(onResume) {
    const el = h('div', 'screen pause');
    el.innerHTML = `<div class="pause-box"><div class="pause-t">PAUSED</div><div class="pause-sub">The asteroid politely waits.</div>
      <button class="btn primary btn-res">▶ RESUME</button><button class="btn btn-set">⚙️ SETTINGS</button>
      <div class="howto"><b>HOW TO PLAY</b><br>🖱️ Hold <b>LMB</b> — dig toward cursor<br><b>A/D</b> — walk · <b>SPACE</b> — jump / jetpack<br><b>RMB / Q</b> — throw dynamite<br>Reach the <b>CORE</b> and smash it before the timer hits zero!</div></div>`;
    this._open(el);
    el.querySelector('.btn-res').onclick = () => { this.audio.click(); this.close(); onResume(); };
    el.querySelector('.btn-set').onclick = () => { this.audio.click(); this.settings(); };
  }

  settings() {
    const app = this.app, st = app.progress.s.settings;
    const box = h('div', 'settings');
    box.innerHTML = `<div class="set-card"><div class="set-t">SETTINGS</div>
      <label>🎵 Music <input type="range" min="0" max="1" step="0.05" class="s-mus" value="${st.music}"></label>
      <label>🔊 Sound FX <input type="range" min="0" max="1" step="0.05" class="s-sfx" value="${st.sfx}"></label>
      <label>📳 Screen shake <input type="range" min="0" max="1.5" step="0.1" class="s-shk" value="${st.shake}"></label>
      <label>✨ Graphics <select class="s-q"><option value="auto">Auto</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></label>
      <div class="set-note">Graphics changes apply on the next asteroid.</div>
      <button class="btn primary s-ok">DONE</button>
      <button class="btn danger s-wipe">Reset progress</button></div>`;
    box.querySelector('.s-q').value = st.quality;
    box.querySelector('.s-mus').oninput = (e) => { st.music = +e.target.value; app.audio.setMusicVolume(st.music); };
    box.querySelector('.s-sfx').oninput = (e) => { st.sfx = +e.target.value; app.audio.setSfxVolume(st.sfx); app.audio.click(); };
    box.querySelector('.s-shk').oninput = (e) => { st.shake = +e.target.value; };
    box.querySelector('.s-q').onchange = (e) => { st.quality = e.target.value; app.setQuality(st.quality); };
    box.querySelector('.s-ok').onclick = () => { this.audio.click(); app.progress.save(); box.remove(); };
    let armed = false;
    box.querySelector('.s-wipe').onclick = (e) => {
      if (!armed) { armed = true; e.target.textContent = 'Really? Click again to wipe everything'; return; }
      app.progress.reset(); location.reload();
    };
    this.root.appendChild(box);
  }
}

export { MATS };
