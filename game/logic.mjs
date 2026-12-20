// STORM OR SKY — pure game logic, no rendering. Seeded and deterministic so the
// same rules drive the browser game and the headless batch playtests.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const BIOMES = ["lagoon", "canyon", "snow", "archipelago"];
export const BIOME_LABEL = {
  lagoon: "Lagoon Coast", canyon: "Night Canyon",
  snow: "Snowfield", archipelago: "Archipelago",
};

const ISLAND_NAMES = [
  "Coral Post", "Palm Letter", "Lighthouse Cay", "Turtle Stamp", "Shell Harbor", "Mango Dock",
  "Ember Mesa", "Lantern Gorge", "Moon River", "Coyote Bluff", "Echo Canyon", "Star Depot",
  "Frost Post", "Pine Parcel", "Aurora Field", "Sled Harbor", "Icicle Dock", "Ember Cabin",
  "Compass Isle", "Envelope Reef", "Gull Summit", "Anchor Bay", "Parcel Peak", "Final Stamp",
];

// 24 named islands, 6 per biome, laid out on the season chart (x,y in 0..1).
export const ISLANDS = ISLAND_NAMES.map((name, i) => {
  const rng = mulberry32(4100 + i * 37);
  const col = i % 6, row = Math.floor(i / 6);
  return {
    id: i, name, biome: BIOMES[row],
    x: 0.10 + col * 0.16 + (rng() - 0.5) * 0.05,
    y: 0.16 + row * 0.22 + (rng() - 0.5) * 0.07,
  };
});

// 12 planes: speed / climb / cargo bays / storm armor / fuel tank / unlock points.
// Livery + wing shape drive the hangar drawing; stats drive the simulation.
export const PLANES = [
  { name: "Post Pup",        speed: 5, climb: 6, cargo: 4, armor: 2, fuel: 5, unlock: 0,    body: "#C8552F", wing: "#F2E3C2", trim: "#D9A441", shape: "mono" },
  { name: "Lagoon Dart",     speed: 8, climb: 7, cargo: 3, armor: 2, fuel: 4, unlock: 120,  body: "#2E7D74", wing: "#F2E3C2", trim: "#C8552F", shape: "dart" },
  { name: "Canyon Mule",     speed: 4, climb: 5, cargo: 8, armor: 5, fuel: 7, unlock: 260,  body: "#8A5A33", wing: "#E8D5AE", trim: "#5B3A22", shape: "cargo" },
  { name: "Snow Owl",        speed: 5, climb: 8, cargo: 5, armor: 4, fuel: 6, unlock: 420,  body: "#EDE4D0", wing: "#B5533C", trim: "#3E6B7A", shape: "mono" },
  { name: "Storm Kettle",    speed: 6, climb: 5, cargo: 6, armor: 9, fuel: 6, unlock: 600,  body: "#4A5568", wing: "#D9A441", trim: "#F2E3C2", shape: "armor" },
  { name: "Gullwing Gus",    speed: 7, climb: 9, cargo: 4, armor: 3, fuel: 5, unlock: 800,  body: "#3E6B7A", wing: "#F2E3C2", trim: "#D9A441", shape: "gull" },
  { name: "Parcel Whale",    speed: 4, climb: 4, cargo: 10, armor: 6, fuel: 9, unlock: 1050, body: "#6B7F59", wing: "#E8D5AE", trim: "#C8552F", shape: "cargo" },
  { name: "Lightning Lark",  speed: 10, climb: 8, cargo: 3, armor: 3, fuel: 4, unlock: 1350, body: "#D9A441", wing: "#4A5568", trim: "#C8552F", shape: "dart" },
  { name: "Night Courier",   speed: 7, climb: 6, cargo: 6, armor: 5, fuel: 8, unlock: 1700, body: "#33395E", wing: "#8FA3C7", trim: "#D9A441", shape: "mono" },
  { name: "Aurora Glider",   speed: 6, climb: 10, cargo: 5, armor: 4, fuel: 7, unlock: 2100, body: "#7A9B76", wing: "#F2E3C2", trim: "#B5533C", shape: "gull" },
  { name: "Iron Postman",    speed: 5, climb: 5, cargo: 8, armor: 10, fuel: 8, unlock: 2600, body: "#7A4A3A", wing: "#4A5568", trim: "#D9A441", shape: "armor" },
  { name: "Final Stamp X",   speed: 9, climb: 9, cargo: 7, armor: 7, fuel: 8, unlock: 3300, body: "#A63D2A", wing: "#F2E3C2", trim: "#2E7D74", shape: "dart" },
];

// 60 real procedural routes between the 24 islands. Distance, gate count,
// cargo value and deadline all derive from the island geometry + seed.
export const ROUTES = Array.from({ length: 60 }, (_, i) => {
  const rng = mulberry32(90210 + i * 131);
  const from = ISLANDS[i % 24];
  let to = ISLANDS[(i * 7 + 5 + Math.floor(i / 24) * 3) % 24];
  if (to.id === from.id) to = ISLANDS[(to.id + 1) % 24];
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const gates = 4 + Math.floor(dist * 9) + Math.floor(rng() * 3);
  return {
    id: i, from: from.id, to: to.id, biome: to.biome,
    distance: Math.round(120 + dist * 900),
    gates,
    cargoValue: Math.round(180 + dist * 620 + rng() * 160),
    deadline: Math.round(gates * (26 + rng() * 7)),
    stormChance: 0.35 + rng() * 0.4,
  };
});

export const CARGO_TYPES = [
  { name: "Love letters", fragile: 1.5, valueMul: 1.2 },
  { name: "Birthday cakes", fragile: 1.8, valueMul: 1.35 },
  { name: "Iron tools", fragile: 0.45, valueMul: 0.9 },
  { name: "Medicine crates", fragile: 1.0, valueMul: 1.5 },
  { name: "Seed sacks", fragile: 0.7, valueMul: 1.0 },
];

// One route flown gate by gate. At every gate the pilot picks the storm ring
// (shortcut: much faster, cargo takes damage) or the clear ring (safe cargo,
// burns fuel and clock). Strategy: "storm" | "clear" | "mixed".
export function simulate(route, plane, strategy, seed, opts = {}) {
  const rng = mulberry32(seed);
  const cargo = CARGO_TYPES[Math.floor(rng() * CARGO_TYPES.length)];
  let integrity = 100, time = 0, fuel = 40 + plane.fuel * 9, stormGates = 0;
  for (let g = 0; g < route.gates; g++) {
    const stormOffered = rng() < route.stormChance + 0.25;
    let pickStorm = false;
    if (stormOffered) {
      if (strategy === "storm") pickStorm = true;
      else if (strategy === "mixed") {
        const timeLeft = route.deadline - time;
        const gatesLeft = route.gates - g;
        pickStorm = (timeLeft / gatesLeft < 24 && integrity > 55) ||
                    (cargo.fragile < 0.8 && integrity > 70);
      }
    }
    const base = 30 - plane.speed * 1.1;
    if (pickStorm) {
      stormGates++;
      time += base * 0.55;
      fuel -= 3.2;
      if (!opts.noCargoDamage) {
        const dmg = (5 + rng() * 13) * cargo.fragile * (1 - plane.armor * 0.055);
        integrity -= dmg;
      }
    } else {
      time += base * (1.05 + rng() * 0.25);
      fuel -= 6.5 - plane.climb * 0.22;
      integrity = Math.min(100, integrity + 0.6); // gentle air, crew re-straps crates
    }
  }
  const onTime = time <= route.deadline;
  const delivered = integrity > 35 && fuel >= 0;
  const win = delivered && onTime;
  const score = Math.max(0, Math.round(
    route.cargoValue * cargo.valueMul * (integrity / 100) *
    (0.55 + plane.cargo * 0.06) +
    (onTime ? (route.deadline - time) * 2.2 : -120) +
    Math.max(0, fuel) * 0.8));
  return { win, delivered, onTime, score, integrity: Math.round(integrity),
           time: Math.round(time), fuel: Math.round(fuel), stormGates,
           cargo: cargo.name };
}

// Declared scale, asserted by tools/verify.mjs and quoted in the dossier.
export const SCALE = {
  routes: ROUTES.length, islands: ISLANDS.length,
  planes: PLANES.length, biomes: BIOMES.length,
  cargoTypes: CARGO_TYPES.length,
};

// Season standings: the player plus 7 rival couriers over the same 60 routes.
export function seasonStandings(playerScore, seed) {
  const rng = mulberry32(seed);
  const rivals = ["Captain Brine", "Mabel Storm", "Old Kettle", "Pippa Gale",
                  "Baron von Post", "Sister Cumulus", "Tomas Tailwind"];
  const rows = rivals.map((name) => ({
    name, points: Math.round(playerScore * (0.55 + rng() * 0.85)),
  }));
  rows.push({ name: "YOU — Post Pup Air", points: playerScore, you: true });
  return rows.sort((a, b) => b.points - a.points);
}
