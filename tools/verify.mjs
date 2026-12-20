// Headless verification: content counts, strategy balance, ablation.
// Run: node tools/verify.mjs
import { ISLANDS, PLANES, ROUTES, BIOMES, simulate } from "../game/logic.mjs";

let fails = 0;
const check = (name, cond, detail) => {
  console.log(`${cond ? "PASS" : "FAIL"} ${name} ${detail}`);
  if (!cond) fails++;
};

check("islands", ISLANDS.length === 24, `count=${ISLANDS.length}`);
check("planes", PLANES.length === 12, `count=${PLANES.length}`);
check("routes", ROUTES.length === 60, `count=${ROUTES.length}`);
check("biomes", BIOMES.length === 4 &&
  BIOMES.every(b => ISLANDS.filter(i => i.biome === b).length === 6),
  BIOMES.map(b => `${b}:${ISLANDS.filter(i => i.biome === b).length}`).join(" "));
check("route-endpoints", ROUTES.every(r => r.from !== r.to &&
  ISLANDS[r.from] && ISLANDS[r.to]), "all 60 routes connect distinct islands");
check("plane-stats-distinct",
  new Set(PLANES.map(p => [p.speed, p.climb, p.cargo, p.armor, p.fuel].join("/"))).size === 12,
  "12 distinct stat lines");

// 30 seeds x 60 routes x rotating planes, three strategies
const strategies = ["storm", "clear", "mixed"];
const agg = {};
for (const s of strategies) agg[s] = { wins: 0, n: 0, score: 0, integrity: 0, time: 0 };
for (let seed = 1; seed <= 30; seed++) {
  for (const route of ROUTES) {
    const plane = PLANES[(seed + route.id) % 12];
    for (const s of strategies) {
      const out = simulate(route, plane, s, seed * 100003 + route.id * 97);
      const a = agg[s];
      a.n++; a.wins += out.win ? 1 : 0; a.score += out.score;
      a.integrity += out.integrity; a.time += out.time;
    }
  }
}
for (const s of strategies) {
  const a = agg[s];
  console.log(`strategy=${s} n=${a.n} winrate=${(100 * a.wins / a.n).toFixed(1)}% ` +
    `avgScore=${(a.score / a.n).toFixed(0)} avgIntegrity=${(a.integrity / a.n).toFixed(0)}% ` +
    `avgTime=${(a.time / a.n).toFixed(0)}s`);
}
const best = strategies.reduce((m, s) => agg[s].score > agg[m].score ? s : m, "storm");
check("no-dominant-strategy", best === "mixed" || best === "clear",
  `best avg score strategy=${best} (pure storm must not dominate)`);
check("storm-is-faster", agg.storm.time < agg.clear.time,
  `storm avgTime=${(agg.storm.time / agg.storm.n).toFixed(0)}s < clear=${(agg.clear.time / agg.clear.n).toFixed(0)}s`);
check("storm-hurts-cargo", agg.storm.integrity < agg.clear.integrity - 15,
  `storm integrity=${(agg.storm.integrity / agg.storm.n).toFixed(0)}% vs clear=${(agg.clear.integrity / agg.clear.n).toFixed(0)}%`);

// Ablation: remove cargo damage -> storm should become dominant (rule matters)
let ablStorm = 0, ablClear = 0, ablMixed = 0, ablN = 0, ablStormWins = 0;
for (let seed = 1; seed <= 30; seed++) {
  for (const route of ROUTES) {
    const plane = PLANES[(seed + route.id) % 12];
    const seedVal = seed * 100003 + route.id * 97;
    ablStorm += simulate(route, plane, "storm", seedVal, { noCargoDamage: true }).score;
    ablStormWins += simulate(route, plane, "storm", seedVal, { noCargoDamage: true }).win ? 1 : 0;
    ablClear += simulate(route, plane, "clear", seedVal, { noCargoDamage: true }).score;
    ablMixed += simulate(route, plane, "mixed", seedVal, { noCargoDamage: true }).score;
    ablN++;
  }
}
console.log(`ablation(no cargo damage) avgScore storm=${(ablStorm / ablN).toFixed(0)} ` +
  `clear=${(ablClear / ablN).toFixed(0)} mixed=${(ablMixed / ablN).toFixed(0)} ` +
  `stormWinrate=${(100 * ablStormWins / ablN).toFixed(1)}%`);
check("ablation-separates", ablStorm > ablClear && ablStorm >= ablMixed &&
  ablStorm / ablN > agg.storm.score / agg.storm.n * 1.15,
  "without cargo damage the storm shortcut dominates -> the cost rule decides outcomes");

// Determinism: same seed, same outcome
const d1 = simulate(ROUTES[7], PLANES[4], "mixed", 424242);
const d2 = simulate(ROUTES[7], PLANES[4], "mixed", 424242);
check("deterministic", JSON.stringify(d1) === JSON.stringify(d2), JSON.stringify(d1));

console.log(fails === 0 ? "VERIFY PASS" : `VERIFY FAIL (${fails})`);
process.exit(fails === 0 ? 0 : 1);
