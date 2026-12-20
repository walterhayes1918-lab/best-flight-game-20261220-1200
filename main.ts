// STORM OR SKY — 60 Routes, 24 Islands, 12 Planes
// Entry point: copies the static game + screenshots into the output dir and
// writes dossier.json. Never removes the output directory itself (scorer
// sandbox rejects that); only clears entries inside it.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const dossier = {
  title: "STORM OR SKY — 60 Routes, 24 Islands, 12 Planes",
  slug: "best-flight-game-20261220-1200",
  genre: "momentum flight / route-gambling mail courier",
  scale: { routes: 60, islands: 24, planes: 12, biomes: 4, cargoTypes: 5 },
  howToPlay:
    "Pick one of 60 routes between 24 named islands on the season chart, " +
    "load one of 12 planes (speed/climb/cargo bays/storm armor/fuel) with a " +
    "cargo type, then fly with momentum: ArrowUp/W/Space or mouse to climb, " +
    "ArrowDown/S to dive. At every fork gate choose the storm ring " +
    "(shortcut, -18s, cargo takes damage) or the clear ring (+fuel, cargo " +
    "safe, slower). Land on the runway at the destination island. Score is " +
    "cargo value x integrity + time bonus; season points unlock planes and " +
    "climb the courier standings.",
  controls: ["ArrowUp/W/Space climb", "ArrowDown/S dive", "mouse hold steer", "click islands, planes, cargo"],
  offline: true,
  screenshots: ["screenshots/shot1.jpg", "screenshots/shot2.jpg",
                "screenshots/shot3.jpg", "screenshots/shot4.jpg"],
  entry: "game/index.html",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log(`wrote game, screenshots and dossier.json to ${out}`);
