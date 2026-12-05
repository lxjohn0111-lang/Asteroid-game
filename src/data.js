// ============================================================================
//  JELLYNAUTS — game data: materials, ores, tools, upgrades, artifacts, lines
// ============================================================================

// Host rock materials. tier = tool tier needed for full speed. hard = HP multiplier.
export const MATS = [
  null,
  { key: 'regolith', name: 'Regolith', tier: 1, hard: 1.0, color: 0x8a7f72, rough: 0.97, metal: 0.0, glow: 0, spark: 0xd8c8b0 },
  { key: 'stone', name: 'Stone', tier: 2, hard: 2.2, color: 0x6f6a66, rough: 0.9, metal: 0.0, glow: 0, spark: 0xc9c0b6 },
  { key: 'basalt', name: 'Basalt', tier: 3, hard: 4.4, color: 0x3c3f47, rough: 0.82, metal: 0.05, glow: 0, spark: 0xaeb6c9 },
  { key: 'ironstone', name: 'Ironstone', tier: 4, hard: 8.0, color: 0x6b3f2a, rough: 0.55, metal: 0.55, glow: 0, spark: 0xffb070 },
  { key: 'obsidian', name: 'Obsidian', tier: 5, hard: 14, color: 0x16131c, rough: 0.12, metal: 0.1, glow: 0, spark: 0xc6a8ff },
  { key: 'crystal', name: 'Crystal Mantle', tier: 6, hard: 24, color: 0x6a4ab0, rough: 0.18, metal: 0.0, glow: 0.35, spark: 0xd9b8ff },
  { key: 'neutronium', name: 'Neutronium', tier: 7, hard: 40, color: 0x2a6f86, rough: 0.3, metal: 0.85, glow: 0.3, spark: 0x8ff6ff },
  { key: 'ice', name: 'Comet Ice', tier: 2, hard: 1.8, color: 0xa9d4ee, rough: 0.12, metal: 0.0, glow: 0.04, spark: 0xe8f8ff },
  { key: 'magma', name: 'Magma Rock', tier: 4, hard: 6.5, color: 0x4a2418, rough: 0.7, metal: 0.1, glow: 0.55, spark: 0xffa040 },
  { key: 'scrap', name: 'Space Scrap', tier: 3, hard: 4.0, color: 0x7d8790, rough: 0.35, metal: 0.9, glow: 0, spark: 0xfff0b0 },
  { key: 'goldstone', name: 'Goldstone', tier: 3, hard: 3.6, color: 0x8f7038, rough: 0.45, metal: 0.6, glow: 0.05, spark: 0xffe08a },
];
export const MAT = Object.fromEntries(MATS.map((m, i) => [m ? m.key : '_', i]));

// Ores embedded in rock. value is base $ (scaled by mission level & upgrades).
export const ORES = [
  null,
  { key: 'copper', name: 'Copper', value: 4, color: 0xd9824e, kind: 'nugget', metal: 1, rough: 0.32, emissive: 0 },
  { key: 'iron', name: 'Iron', value: 6, color: 0x9aa0a8, kind: 'nugget', metal: 1, rough: 0.42, emissive: 0 },
  { key: 'silver', name: 'Silver', value: 12, color: 0xe6ebf2, kind: 'nugget', metal: 1, rough: 0.16, emissive: 0 },
  { key: 'gold', name: 'Gold', value: 25, color: 0xffc843, kind: 'nugget', metal: 1, rough: 0.12, emissive: 0.04 },
  { key: 'cheese', name: 'Space Cheese', value: 40, color: 0xffd24a, kind: 'cheese', metal: 0, rough: 0.55, emissive: 0.05 },
  { key: 'platinum', name: 'Platinum', value: 55, color: 0xdfe6ee, kind: 'crystalnugget', metal: 1, rough: 0.08, emissive: 0.02 },
  { key: 'emerald', name: 'Emerald', value: 90, color: 0x28e07a, kind: 'hexgem', metal: 0, rough: 0.05, emissive: 0.18 },
  { key: 'ruby', name: 'Ruby', value: 150, color: 0xff2350, kind: 'gem', metal: 0, rough: 0.05, emissive: 0.2 },
  { key: 'sapphire', name: 'Sapphire', value: 240, color: 0x2f6bff, kind: 'gem', metal: 0, rough: 0.05, emissive: 0.2 },
  { key: 'diamond', name: 'Diamond', value: 400, color: 0xeaffff, kind: 'diamond', metal: 0, rough: 0.0, emissive: 0.25 },
  { key: 'opal', name: 'Star Opal', value: 700, color: 0xffb8f0, kind: 'opal', metal: 0, rough: 0.1, emissive: 0.25 },
  { key: 'unob', name: 'Unobtainium', value: 1300, color: 0xb84dff, kind: 'unob', metal: 0.2, rough: 0.1, emissive: 1.2 },
];
export const ORE = Object.fromEntries(ORES.map((o, i) => [o ? o.key : '_', i]));

// Ore tables per host material tier. [oreKey, weight]
export const ORE_TABLE = {
  1: [['copper', 10], ['iron', 6], ['silver', 2], ['gold', 0.6]],
  2: [['copper', 6], ['iron', 8], ['silver', 5], ['gold', 2], ['cheese', 0.6]],
  3: [['iron', 4], ['silver', 6], ['gold', 5], ['cheese', 1.2], ['platinum', 1.5], ['emerald', 0.6]],
  4: [['silver', 3], ['gold', 6], ['platinum', 4], ['emerald', 2], ['ruby', 0.8], ['cheese', 1]],
  5: [['gold', 3], ['platinum', 5], ['emerald', 4], ['ruby', 3], ['sapphire', 1.2], ['opal', 0.2]],
  6: [['platinum', 3], ['emerald', 3], ['ruby', 4], ['sapphire', 4], ['diamond', 1.5], ['opal', 0.6], ['unob', 0.1]],
  7: [['ruby', 2], ['sapphire', 4], ['diamond', 4], ['opal', 2], ['unob', 0.6]],
};

// Digging tools. dps = density removed per second at hardness 1.
export const TOOLS = [
  { key: 'shovel', name: 'Trusty Shovel', tier: 1, dps: 2.6, radius: 0.78, range: 2.3, style: 'swing', rate: 3.2, price: 0,
    desc: 'Smells like garden. Gets the job done. Eventually.' },
  { key: 'pickaxe', name: 'Pickaxe 3000', tier: 2, dps: 4.6, radius: 0.85, range: 2.5, style: 'swing', rate: 3.6, price: 150,
    desc: 'The "3000" is purely for marketing.' },
  { key: 'jackhammer', name: 'Jackhammer Jr.', tier: 3, dps: 8.5, radius: 0.92, range: 2.5, style: 'jitter', rate: 18, price: 900,
    desc: 'Shakes rocks. Shakes you. Shakes your soul.' },
  { key: 'drill', name: 'Twistomatic Drill', tier: 4, dps: 15, radius: 1.05, range: 2.9, style: 'spin', rate: 0, price: 4000,
    desc: 'Lefty loosey, righty DESTROY-ey.' },
  { key: 'laser', name: 'Laser Drill MK-II', tier: 5, dps: 26, radius: 0.95, range: 6.5, style: 'beam', rate: 0, price: 15000,
    desc: 'Do not look into laser with remaining eye.' },
  { key: 'plasma', name: 'Plasma Sprayer', tier: 6, dps: 44, radius: 1.55, range: 5.2, style: 'plasma', rate: 0, price: 50000,
    desc: 'Like a garden hose, but the water is a star.' },
  { key: 'singularity', name: 'Singularity Spoon', tier: 7, dps: 80, radius: 2.1, range: 5.8, style: 'blackhole', rate: 0, price: 160000,
    desc: 'Contains one (1) tiny black hole. Do not lick.' },
  { key: 'spatula', name: 'Big Bang Spatula', tier: 8, dps: 160, radius: 2.8, range: 7.0, style: 'cosmic', rate: 0, price: 500000,
    desc: 'Flips pancakes. Flips universes. Same thing really.' },
];
export const TOOL_LEVEL_MAX = 5; // sharpen levels per tool
export function toolUpgradeCost(toolIdx, lvl) { // cost to go from lvl -> lvl+1
  const base = Math.max(40, TOOLS[toolIdx].price * 0.3);
  return Math.round(base * Math.pow(1.85, lvl));
}
export function toolStats(toolIdx, lvl) {
  const t = TOOLS[toolIdx];
  return { ...t, dps: t.dps * (1 + 0.28 * lvl), radius: t.radius * (1 + 0.06 * lvl), range: t.range * (1 + 0.04 * lvl) };
}

// General upgrades (Barry's shop)
export const UPGRADES = {
  speed: { name: 'Jelly Legs', icon: '🦵', max: 5, base: 60, growth: 1.9, cat: 'gear',
    desc: 'Walk faster. Wobble harder.', fx: (l) => `Walk speed +${l * 10}%` },
  fuel: { name: 'Jetpack Tank', icon: '⛽', max: 8, base: 50, growth: 1.75, cat: 'gear',
    desc: 'More flying, less falling.', fx: (l) => `Fuel ${(1.4 + l * 0.45).toFixed(1)}s` },
  thrust: { name: 'Afterburners', icon: '🔥', max: 5, base: 120, growth: 2.0, cat: 'gear',
    desc: 'Go up. Faster. With flames.', fx: (l) => `Thrust +${l * 12}%` },
  magnet: { name: 'Ore Magnet', icon: '🧲', max: 8, base: 45, growth: 1.7, cat: 'gear',
    desc: 'Loot comes to you. Like a true celebrity.', fx: (l) => `Range ${(2.2 + l * 0.9).toFixed(1)}m` },
  bombs: { name: 'Dynamite Belt', icon: '🧨', max: 8, base: 80, growth: 1.85, cat: 'boom',
    desc: 'More pockets. More dynamite. More problems.', fx: (l) => `${3 + l} dynamite / mission` },
  bombPower: { name: 'Extra Boom', icon: '💥', max: 6, base: 220, growth: 2.1, cat: 'boom',
    desc: 'Bigger kaboom. Science!', fx: (l) => `Blast radius ${(2.3 + l * 0.38).toFixed(1)}m` },
  haggle: { name: 'Haggling Skills', icon: '🤝', max: 10, base: 150, growth: 1.65, cat: 'econ',
    desc: 'Barry pays more for ore. Barry is sad about it.', fx: (l) => `Ore value +${l * 12}%` },
  chrono: { name: 'Chrono Brake', icon: '⏳', max: 6, base: 260, growth: 2.0, cat: 'econ',
    desc: 'Gently asks the asteroid to slow down.', fx: (l) => `+${l * 7}s before impact` },
  luck: { name: 'Lucky Sock', icon: '🧦', max: 5, base: 900, growth: 2.2, cat: 'econ',
    desc: 'Unwashed since launch. Very lucky.', fx: (l) => `Rare finds +${l * 20}%` },
  scanner: { name: 'Deep Scanner', icon: '📡', max: 3, base: 400, growth: 4.0, cat: 'econ',
    desc: 'See treasure through rock. Feel like a wizard.', fx: (l) => ['Off', 'Treasure pings', '+ Artifact radar', '+ Gem x-ray'][l] },
  sats: { name: 'Pew-Pew Satellites', icon: '🛰️', max: 6, base: 450, growth: 2.3, cat: 'helpers',
    desc: 'Orbiting lasers that dig for you. Union-free.', fx: (l) => `${l} satellite${l === 1 ? '' : 's'}` },
  satPower: { name: 'Satellite Lasers', icon: '🔫', max: 8, base: 650, growth: 1.85, cat: 'helpers',
    desc: 'Make the pew-pews pew-pewier.', fx: (l) => `Laser power +${l * 35}%` },
  drone: { name: 'Dig Buddy', icon: '🤖', max: 5, base: 2200, growth: 2.25, cat: 'helpers',
    desc: 'A tiny jelly in a tiny drone. Digs ore near you.', fx: (l) => (l === 0 ? 'Not hired' : `Buddy Lv.${l}`) },
};
export function upgradeCost(key, lvl) {
  const u = UPGRADES[key];
  return Math.round(u.base * Math.pow(u.growth, lvl));
}

// ---------------------------------------------------------------------------
//  Artifacts — 36 collectibles in 6 sets
// ---------------------------------------------------------------------------
export const ARTIFACT_SETS = [
  { key: 'lost', name: 'Earthly Lost & Found', bonus: 'Ore value +10%', color: '#ffd36b' },
  { key: 'junk', name: 'Space Junk', bonus: 'Jetpack fuel +20%', color: '#9fd3ff' },
  { key: 'fossil', name: 'Ancient Fossils', bonus: 'Dig power +10%', color: '#e9c08f' },
  { key: 'alien', name: 'Alien Tech', bonus: 'Magnet range +25%', color: '#8dffb4' },
  { key: 'snack', name: 'Cosmic Snacks', bonus: '+10s impact timer', color: '#ff9fc8' },
  { key: 'legend', name: 'Legendary Relics', bonus: 'All income +25%', color: '#ffb347' },
];
export const ARTIFACTS = [
  { key: 'sock', set: 'lost', name: 'Lost Sock', rarity: 1, desc: "Finally. The dryer's portal leads HERE." },
  { key: 'duck', set: 'lost', name: 'Rubber Duck', rarity: 1, desc: 'Squeaks in a vacuum. Physicists hate this.' },
  { key: 'dentures', set: 'lost', name: "Grandma's Dentures", rarity: 1, desc: "She's been looking for these since 1994." },
  { key: 'remote', set: 'lost', name: 'TV Remote', rarity: 1, desc: "Found between the asteroid's couch cushions." },
  { key: 'keys', set: 'lost', name: 'Car Keys', rarity: 2, desc: 'They were in the last place you looked. Obviously.' },
  { key: 'earbud', set: 'lost', name: 'Single Earbud', rarity: 2, desc: 'The other one is in a different asteroid.' },

  { key: 'satellite', set: 'junk', name: 'Retro Satellite', rarity: 2, desc: 'Still broadcasting elevator music.' },
  { key: 'glove', set: 'junk', name: 'Astronaut Glove', rarity: 1, desc: 'Lost during a historic high-five.' },
  { key: 'toiletseat', set: 'junk', name: 'Zero-G Toilet Seat', rarity: 2, desc: 'Space certified. Please do not ask.' },
  { key: 'floppy', set: 'junk', name: 'Floppy Disk', rarity: 1, desc: 'Contains 1.44 MB of ancient memes.' },
  { key: 'golfball', set: 'junk', name: 'Lunar Golf Ball', rarity: 1, desc: 'FORE! (light-years)' },
  { key: 'flag', set: 'junk', name: 'Tiny Flag', rarity: 2, desc: 'Claims this asteroid for... someone. Unclear.' },

  { key: 'trilobite', set: 'fossil', name: 'Space Trilobite', rarity: 2, desc: 'Ancestor of every bug in the code.' },
  { key: 'dinoegg', set: 'fossil', name: 'Dino Egg', rarity: 2, desc: 'Still warm. Why is it still warm.' },
  { key: 'amber', set: 'fossil', name: 'Bug in Amber', rarity: 2, desc: "Do NOT clone. We've all seen how that goes." },
  { key: 'tooth', set: 'fossil', name: 'Giant Tooth', rarity: 1, desc: 'Belonged to something with a VERY big smile.' },
  { key: 'squidskull', set: 'fossil', name: 'Space Squid Skull', rarity: 3, desc: 'Space squids had excellent dental plans.' },
  { key: 'fern', set: 'fossil', name: 'Fossil Fern', rarity: 1, desc: 'Proof that plants tried space before us.' },

  { key: 'raygun', set: 'alien', name: 'Ray Gun', rarity: 2, desc: 'Safety is on. Probably. There is no label.' },
  { key: 'pocketpet', set: 'alien', name: 'Pocket Pet', rarity: 2, desc: 'Not fed in 3 million years. Extremely hungry.' },
  { key: 'lavalamp', set: 'alien', name: 'Lava Lamp', rarity: 2, desc: 'Alien interior design peaked early.' },
  { key: 'discoball', set: 'alien', name: 'Disco Ball', rarity: 3, desc: 'This asteroid was a party rock all along.' },
  { key: 'hoverboard', set: 'alien', name: 'Hoverboard', rarity: 3, desc: "Doesn't work on water. Or anywhere, really." },
  { key: 'crystalskull', set: 'alien', name: 'Crystal Skull', rarity: 3, desc: 'Whispers movie spoilers. Constantly.' },

  { key: 'burger', set: 'snack', name: 'Star Burger', rarity: 1, desc: 'Still fresh. Preservatives are terrifying.' },
  { key: 'pizza', set: 'snack', name: 'Cosmic Pizza', rarity: 1, desc: 'Aliens confirm: pineapple belongs.' },
  { key: 'donut', set: 'snack', name: 'Frozen Donut', rarity: 1, desc: 'Ring-shaped, like Saturn. But tastier.' },
  { key: 'bubbletea', set: 'snack', name: 'Bubble Tea', rarity: 2, desc: 'The bubbles are tiny planets. Chew carefully.' },
  { key: 'taco', set: 'snack', name: 'Golden Taco', rarity: 3, desc: 'It is Tuesday. Forever.' },
  { key: 'icecream', set: 'snack', name: 'Astro Ice Cream', rarity: 2, desc: 'Freeze-dried. Tastes like chalk and victory.' },

  { key: 'goldtoilet', set: 'legend', name: 'Golden Throne', rarity: 4, desc: 'Fit for a king. Or one very rich jelly.' },
  { key: 'crown', set: 'legend', name: 'Crown of Pluto', rarity: 4, desc: 'Pluto is still mad about the planet thing.' },
  { key: 'teapot', set: 'legend', name: 'Orbiting Teapot', rarity: 4, desc: 'Philosophers said it existed. They were right.' },
  { key: 'trophy', set: 'legend', name: "World's Best Jelly", rarity: 3, desc: 'Self-awarded. Still totally counts.' },
  { key: 'mixtape', set: 'legend', name: 'Cosmic Mixtape', rarity: 3, desc: 'Side B is just whale noises. Bangers.' },
  { key: 'spoon', set: 'legend', name: 'Infinity Spoon', rarity: 4, desc: 'Stirs coffee across all dimensions at once.' },
];
export const RARITY = [null,
  { name: 'Common', color: '#cfd8e3', value: 60 },
  { name: 'Rare', color: '#5fb6ff', value: 180 },
  { name: 'Epic', color: '#c77dff', value: 500 },
  { name: 'Legendary', color: '#ffb000', value: 1400 },
];

// ---------------------------------------------------------------------------
//  Asteroid types
// ---------------------------------------------------------------------------
export const AST_TYPES = {
  standard: { name: 'Rocky', tag: '', color: '#c9b8a6' },
  golden: { name: 'Golden', tag: 'ORE VALUE x2', color: '#ffd24a' },
  icy: { name: 'Icy Comet', tag: 'SLIPPERY & SHINY', color: '#9fe2ff' },
  hollow: { name: 'Hollow', tag: 'CAVES & GOBBLERS', color: '#b7ff9f' },
  junk: { name: 'Junkyard', tag: 'TREASURE GALORE', color: '#b9c3cc' },
  boom: { name: 'Explosive', tag: 'HANDLE WITH CARE', color: '#ff7a4a' },
  magma: { name: 'Molten', tag: 'HOT HOT HOT', color: '#ff9a3c' },
  boss: { name: 'SENTIENT', tag: 'IT HAS A FACE', color: '#ff4f6d' },
};

export const AST_NICKNAMES = [
  'Big Kevin', 'Doug', 'The Unpleasantness', 'Space Potato', 'Sir Crashalot', 'Mildly Concerning Rock',
  "Dave's Mistake", 'Rockzilla', 'Mr. Pebbles', "Ol' Smashy", 'The Monday', 'Gravel Gary', 'Chunky Boi',
  'Spudnik', 'Lord Thuddington', 'The Boulder Dash', 'Karen-427', 'Stoney McStoneface', 'Bad News Barbara',
  'Hurtling Herbert', 'The Inconvenience', 'Rocky Balboulder', 'Meteor Meyer', 'Crumbly Carl', 'Planet Wrecker 9000',
  'Unexpected Brenda', 'The Big Nope', 'Captain Doom', 'Clod Hopper', 'Grumbles',
];
export const BOSS_NAMES = ['GERALD', 'BARRY\'S EX', 'THE ROCK THAT TALKS', 'GRUMPUS MAXIMUS', 'UNCLE BOULDER', 'LORD CRUNCH'];

// ---------------------------------------------------------------------------
//  Dialogue. speaker: cmd | doc | barry
// ---------------------------------------------------------------------------
export const SPEAKERS = {
  cmd: { name: 'Cmdr. Wobbleton', color: '#b98cff' },
  doc: { name: 'Dr. Goo', color: '#5ff0e0' },
  barry: { name: 'Bargain Barry', color: '#ffa94d' },
};

export const LINES = {
  intro1: [
    ['cmd', 'GUS! Wake up! A rock the size of a stadium is heading straight for Earth!'],
    ['cmd', 'Dig to its CORE and crack it open. Use the shovel. Yes. The shovel.'],
    ['doc', 'If it hits us, that is scientifically bad. Like, Monday-morning bad.'],
  ],
  start: [
    ['cmd', 'Another one, Gus! They call this one {name}. Rude. Smash it.'],
    ['cmd', 'Earth is counting on you. So is my mortgage.'],
    ['cmd', 'Intel says {name} is full of loot. And rocks. Mostly rocks.'],
    ['cmd', 'Dig to the core, crack it, be home for dinner. Easy.'],
    ['doc', 'This asteroid smells like burnt toast. That is either science or a stroke.'],
    ['doc', 'Fun fact: asteroids are just planets that gave up on their dreams.'],
    ['doc', 'My calculations say we are doomed. My calculator also says "80085". Unreliable.'],
    ['cmd', 'Gus, this is it. The big one. Well, a big one. One of many. Go!'],
    ['doc', 'I have named this rock {name}. Please destroy my child.'],
  ],
  boss: [
    ['doc', "Uh... Commander? The asteroid has a FACE. And it's FROWNING."],
    ['cmd', 'Sentient asteroid {name} detected! It hates us! Dig it anyway!'],
  ],
  firstOre: [
    ['cmd', 'Ooh, shiny! Grab everything — it pays for upgrades at Barry\'s!'],
    ['doc', 'Ore detected! Statistically, the shiny bits are worth more than the dull bits.'],
  ],
  tooHard: [
    ['cmd', "That rock's too tough for your {tool}! Upgrade at Barry's after the mission!"],
    ['doc', 'Material too hard! Try dynamite. Dynamite solves 94% of problems.'],
    ['cmd', 'Your {tool} is basically tickling it. Try a bomb, Gus!'],
  ],
  half: [
    ['cmd', 'Halfway to impact! Please panic at a reasonable pace.'],
    ['doc', 'Half the time is gone. The other half is also going. Time is like that.'],
  ],
  t30: [
    ['cmd', "THIRTY SECONDS! I'm stress-eating my headset!"],
    ['doc', 'Thirty seconds. I am updating my will. Gus, you get nothing.'],
  ],
  t10: [
    ['cmd', 'TEN SECONDS! SAY GOODBYE TO — no wait — DIG! DIIIIG!'],
    ['doc', 'Ten seconds! Assume the crash position! Which is crying!'],
  ],
  coreSeen: [
    ['cmd', 'I see the CORE! Hit it with everything you have!'],
    ['doc', 'Core exposed! Hit the glowy bit. Always hit the glowy bit.'],
  ],
  coreHalf: [
    ['cmd', "It's cracking! Keep going, Gus!"],
    ['doc', 'Core integrity failing! This is the GOOD kind of failing!'],
  ],
  idle: [
    ['cmd', 'Gus? Are you... napping? On a doomsday rock?'],
    ['cmd', 'Gus, the asteroid will not dig itself. I checked.'],
    ['doc', 'Gus has stopped moving. Is he buffering?'],
  ],
  artifact: [
    ['cmd', 'Is that a {item}?! In SPACE? Bag it!'],
    ['doc', 'A {item}! Fascinating. I must lick it for science.'],
    ['cmd', 'A {item}! The museum is gonna lose its mind.'],
  ],
  chest: [
    ['cmd', 'A treasure chest! Who keeps treasure in an asteroid? Space pirates, obviously.'],
    ['doc', 'Treasure! Probably not cursed. Probably.'],
  ],
  meteors: [
    ['cmd', 'Meteor shower incoming! Free digging, painful hats!'],
    ['doc', "Meteors! Tiny asteroids. The asteroid's children. Show no mercy."],
  ],
  supply: [
    ['cmd', "Supply pod inbound! Don't let it land on you, it's not insured."],
    ['cmd', 'Care package dropping! Barry threw in a coupon. It is expired.'],
  ],
  flare: [
    ['doc', 'Solar flare! Your tool is SUPERCHARGED! Dig, dig, dig!'],
    ['cmd', 'The sun is cheering for you, Gus! Dig power doubled!'],
  ],
  lowgrav: [
    ['doc', 'Gravity is glitching! Enjoy the floaty bits!'],
    ['cmd', 'Low gravity! Jump around like a happy little jelly bean!'],
  ],
  whale: [
    ['doc', 'Is that... a space whale? Do NOT make eye contact.'],
    ['cmd', 'Space whale off the port bow! It is singing. Badly.'],
  ],
  critters: [
    ['cmd', 'Gobblers! They EAT loot. Bonk them and they pop like piñatas!'],
    ['doc', 'Gobblers detected. Adorable. Greedy. Very bonkable.'],
  ],
  golden: [
    ['cmd', 'A GOLDEN GOBBLER! Bonk it! It is worth a fortune!'],
  ],
  comet: [
    ['doc', 'Bonus comet in low orbit! Jetpack into it for cash!'],
    ['cmd', 'Lucky comet! Fly into it, Gus! Grab that money!'],
  ],
  frenzy: [
    ['cmd', 'FRENZY MODE! Gus has entered the zone!'],
    ['doc', 'Combo levels off the charts! I need a bigger chart!'],
  ],
  quake: [
    ['doc', 'Asteroid quake! Things are shaking loose! Mostly money!'],
  ],
  tnt: [
    ['cmd', 'Dynamite crate! Hit it and RUN, Gus!'],
  ],
  win: [
    ['cmd', 'YOU DID IT! Earth lives to procrastinate another day!'],
    ['doc', 'Asteroid neutralized! I will now stop hyperventilating. Eventually.'],
    ['cmd', 'MAGNIFICENT! I may cry. I am crying. Into my mustache.'],
  ],
  lose: [
    ['cmd', '...Well. Earth has a new dent. We\'ll put a band-aid on it.'],
    ['doc', 'Impact confirmed. On the bright side: new lake!'],
  ],
  shop: [
    ['barry', "Welcome to Barry's Bargain Bunker! Everything's legal-ish!"],
    ['barry', "Ooh, look at that wallet. Let's make it lighter."],
    ['barry', 'No refunds. No questions. No problem!'],
    ['barry', 'Fresh upgrades! Fell off the back of a space truck!'],
    ['barry', 'Buy something, or I start singing. Nobody wants that.'],
    ['barry', 'Ah, my favorite customer! Also my only customer.'],
  ],
  buy: [
    ['barry', 'Pleasure doing business! Mostly mine.'],
    ['barry', 'Excellent choice! I would have bought it too. With your money.'],
    ['barry', 'Cha-ching! That sound means friendship.'],
    ['barry', 'Sold! No backsies.'],
  ],
  broke: [
    ['barry', 'Not enough cash, pal. Go dig up some more rocks.'],
    ['barry', 'Barry runs a business, not a charity. Come back richer.'],
  ],
};

export const BARKS = {
  ore: ['Shiny!', 'Mine!', 'Ka-ching!', 'Ooh!', 'Yoink!', 'Money!', 'Pretty!'],
  bigOre: ['JACKPOT!', 'OH BABY!', 'SO SHINY!', 'I\'M RICH!'],
  jet: ['Wheee!', 'Weeee!', 'Up up up!'],
  tooHard: ['Hnnngh!', 'Nope.', 'Ow, my wrist.', 'Too crunchy!', 'Rude rock.'],
  hurt: ['Oof!', 'Ow!', 'Rude!', 'Hey!', 'Ouchie!'],
  artifact: ['Treasure!', 'Ooh, what\'s this?', 'Museum time!'],
  frenzy: ['UNSTOPPABLE!', 'DIG DIG DIG!', 'I AM THE DRILL!'],
  land: ['Boing!', 'Splat!'],
  core: ['Take THAT!', 'Crack, you!', 'Hiyaa!'],
  bossHurt: ['OW!', 'Stop that!', 'That tickles!', 'Rude!!', 'My FACE!', 'I have feelings!', 'Not the nose!', 'Why are you like this?!'],
};

export const HEADLINES_WIN = [
  'LOCAL JELLY SAVES PLANET, ASKS FOR SNACK',
  'ASTEROID "{name}" CANCELLED DUE TO JELLY',
  'SCIENTISTS CONFIRM: EARTH STILL THERE',
  'DOOMSDAY POSTPONED. MONDAY, SADLY, STILL ON',
  'HERO REFUSES INTERVIEW, MOUTH FULL OF GOLD',
  'STOCKS UP 3% ON NEWS OF NOT EXPLODING',
  "DINOSAURS: 'WHERE WAS THIS GUY 66 MILLION YEARS AGO?'",
  'ASTEROID REDUCED TO GRAVEL. GRAVEL INDUSTRY THRILLED',
  'PLANET THANKS JELLY WITH STRONGLY WORDED THANK-YOU NOTE',
  'WOBBLY HERO STRIKES AGAIN. CROWD WOBBLES IN APPROVAL',
];
export const HEADLINES_LOSE = [
  'ASTEROID HITS OCEAN. FISH: "RUDE."',
  'NEW CRATER OPENS AS TOURIST ATTRACTION',
  'EARTH GETS BAND-AID, INSISTS IT IS "FINE"',
  'SCIENTISTS: "WELL, THAT HAPPENED"',
  "MAN'S LAWN RUINED, DEMANDS REFUND FROM SPACE",
  '"{name}" LANDS, IMMEDIATELY ASKS FOR DIRECTIONS',
  'EARTH NOW 0.0001% MORE ROCK',
  'GRAVITY WORKS, CONFIRMS ASTEROID',
  'IMPACT SITE RENAMED "OOPS VALLEY"',
];

export const TIPS = [
  'Hold LEFT MOUSE to dig toward your cursor.',
  'Throw dynamite (RIGHT MOUSE / Q) at rock that is too hard.',
  'Hold SPACE in the air to use your jetpack.',
  'Bonk Gobblers — they are piñatas full of loot.',
  'Keep digging without pause to build a COMBO multiplier.',
  'Artifacts complete sets — each set gives a permanent bonus.',
  'Satellites dig on their own and beam ore straight to you.',
  'Deeper layers hide much more valuable gems.',
  'Hit dynamite crates from a distance. Trust us.',
];
