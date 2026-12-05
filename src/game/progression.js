// ============================================================================
//  Persistent progression: money, tools, upgrades, artifact collection, stats.
// ============================================================================
import { SDK } from '../sdk.js';
import { TOOLS, UPGRADES, ARTIFACTS, ARTIFACT_SETS, RARITY, upgradeCost, toolUpgradeCost, toolStats, TOOL_LEVEL_MAX } from '../data.js';

function defaults() {
  return {
    v: 1,
    money: 0,
    level: 1,
    tool: 0,
    toolsOwned: TOOLS.map((t, i) => i === 0),
    toolLvl: TOOLS.map(() => 0),
    up: Object.fromEntries(Object.keys(UPGRADES).map((k) => [k, 0])),
    artifacts: {},
    stats: { saved: 0, lost: 0, earned: 0, blocks: 0, ores: 0, bestCombo: 0, bombs: 0, critters: 0, missions: 0, chests: 0, playTime: 0 },
    settings: { music: 0.55, sfx: 0.9, quality: 'auto', shake: 1, muted: false },
    earthDamage: 0,
    seenIntro: false,
    seenTips: {},
  };
}

function merge(base, data) {
  if (!data || typeof data !== 'object') return base;
  for (const k of Object.keys(base)) {
    if (!(k in data)) continue;
    const b = base[k], d = data[k];
    if (Array.isArray(b)) { if (Array.isArray(d)) for (let i = 0; i < b.length; i++) if (d[i] !== undefined) b[i] = d[i]; }
    else if (b && typeof b === 'object') base[k] = merge(b, d);
    else if (typeof d === typeof b) base[k] = d;
  }
  return base;
}

export class Progress {
  constructor() {
    this.s = defaults();
    this._saveT = null;
  }
  load() { this.s = merge(defaults(), SDK.load()); this.s.toolsOwned[0] = true; return this; }
  save(now = false) {
    if (now) { clearTimeout(this._saveT); this._saveT = null; SDK.save(this.s); return; }
    if (this._saveT) return;
    this._saveT = setTimeout(() => { this._saveT = null; SDK.save(this.s); }, 400);
  }
  reset() { this.s = defaults(); this.save(true); }

  get money() { return this.s.money; }
  addMoney(v) { this.s.money = Math.max(0, Math.round(this.s.money + v)); }
  spend(v) { if (this.s.money < v) return false; this.s.money -= v; return true; }

  // ---------- artifacts ----------
  hasArtifact(key) { return (this.s.artifacts[key] || 0) > 0; }
  ownedSet() { return new Set(Object.keys(this.s.artifacts).filter((k) => this.s.artifacts[k] > 0)); }
  addArtifact(key) {
    const before = this.completedSets();
    const isNew = !this.hasArtifact(key);
    this.s.artifacts[key] = (this.s.artifacts[key] || 0) + 1;
    const after = this.completedSets();
    const newSet = after.find((k) => !before.includes(k)) || null;
    return { isNew, newSet };
  }
  artifactValue(key, level) {
    const a = ARTIFACTS.find((x) => x.key === key);
    const base = RARITY[a.rarity].value * (1 + (level - 1) * 0.15);
    return Math.round(base * (this.hasArtifact(key) ? 0.5 : 1));
  }
  completedSets() {
    return ARTIFACT_SETS.filter((set) => ARTIFACTS.filter((a) => a.set === set.key).every((a) => this.hasArtifact(a.key))).map((s) => s.key);
  }
  setProgress(setKey) {
    const list = ARTIFACTS.filter((a) => a.set === setKey);
    return { have: list.filter((a) => this.hasArtifact(a.key)).length, total: list.length };
  }
  collectionCount() { return ARTIFACTS.filter((a) => this.hasArtifact(a.key)).length; }

  // ---------- tools ----------
  get toolIdx() { return this.s.tool; }
  toolStats() { return toolStats(this.s.tool, this.s.toolLvl[this.s.tool]); }
  buyTool(i) {
    if (this.s.toolsOwned[i]) { this.s.tool = i; return true; }
    if (!this.spend(TOOLS[i].price)) return false;
    this.s.toolsOwned[i] = true; this.s.tool = i;
    return true;
  }
  toolUpCost(i) { const l = this.s.toolLvl[i]; return l >= TOOL_LEVEL_MAX ? Infinity : toolUpgradeCost(i, l); }
  upgradeTool(i) {
    const c = this.toolUpCost(i);
    if (!isFinite(c) || !this.spend(c)) return false;
    this.s.toolLvl[i]++;
    return true;
  }

  // ---------- upgrades ----------
  upLevel(k) { return this.s.up[k] || 0; }
  upCost(k) { const l = this.upLevel(k); return l >= UPGRADES[k].max ? Infinity : upgradeCost(k, l); }
  buyUpgrade(k) {
    const c = this.upCost(k);
    if (!isFinite(c) || !this.spend(c)) return false;
    this.s.up[k]++;
    return true;
  }

  // Everything a mission needs, derived from upgrades + set bonuses
  derived() {
    const u = (k) => this.upLevel(k);
    const sets = new Set(this.completedSets());
    return {
      speed: 6.2 * (1 + 0.1 * u('speed')),
      fuel: (1.4 + 0.45 * u('fuel')) * (sets.has('junk') ? 1.2 : 1),
      thrust: 36 * (1 + 0.12 * u('thrust')),
      magnet: (2.2 + 0.9 * u('magnet')) * (sets.has('alien') ? 1.25 : 1),
      bombs: 3 + u('bombs'),
      bombRadius: 2.3 + 0.38 * u('bombPower'),
      oreMult: (1 + 0.12 * u('haggle')) * (sets.has('lost') ? 1.1 : 1),
      timeBonus: 7 * u('chrono') + (sets.has('snack') ? 10 : 0),
      luck: u('luck'),
      scanner: u('scanner'),
      sats: u('sats'),
      satPower: 1 + 0.35 * u('satPower'),
      drone: u('drone'),
      digMult: sets.has('fossil') ? 1.1 : 1,
      incomeMult: sets.has('legend') ? 1.25 : 1,
      tool: this.toolStats(),
      toolIdx: this.s.tool,
    };
  }
}

export const progress = new Progress();
