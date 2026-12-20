# STORM OR SKY — 60 Routes, 24 Islands, 12 Planes

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/walterhayes1918-lab/best-flight-game-20261220-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/walterhayes1918-lab/best-flight-game-20261220-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

A momentum-flight mail-courier game about gambling on the weather. At every
fork gate you choose: punch through the **storm ring** (shortcut, −18s, but
your cargo takes damage) or climb through the **clear ring** (+fuel, cargo
safe, but the clock and the tank bleed). The price is your place in the
season standings.

## Scale (all real, all playable)

- **60 routes** — procedurally laid between the islands, each with its own
  distance, gate count, cargo value and deadline.
- **24 named islands** — 6 each across 4 biomes: Lagoon Coast, Night Canyon,
  Snowfield, Archipelago.
- **12 planes** — distinct speed / climb / cargo bays / storm armor / fuel
  stat lines, unlocked with season points.
- **5 cargo types** — love letters and birthday cakes pay more and break
  easier; iron tools shrug off lightning.

## How to play

1. **Season chart** — click an island or page through the 60 routes; the
   storm cell sits on the shortcut.
2. **Hangar** — pick a plane and a cargo. Fragile cargo + storm armor is a
   build; so is a fast dart with iron tools.
3. **Fly** — `↑`/`W`/`Space` climb, `↓`/`S` dive, or hold the mouse.
   Diving builds speed, climbing bleeds it. Altitude / speed / heading,
   cargo integrity, fuel and the deadline are on the instrument plaque.
4. **Land** on the destination runway. Score = cargo value × integrity +
   time bonus. Season points unlock planes and climb the courier table.

Fully offline static game: open `game/index.html` (serve the folder, ES
modules need http). Logic is seeded and headless-testable:
`node tools/verify.mjs` runs 30 seeds × 60 routes × 3 strategies plus an
ablation (remove cargo damage and the storm shortcut dominates — the cost
rule is what makes the choice a choice).

MIT licensed. Art: soft 3D clay cartoon family generated for this build.
