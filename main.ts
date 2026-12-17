import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Velvet Espresso & Vanilla Simmer (room scent only)",
  "Need: 750 ml water; 60 g medium-roast beans, coarsely cracked; 1 vanilla pod, split/scraped (pod + seeds); 2 tsp brown sugar; 1 tsp cocoa; 2 cracked cardamom pods; 5 cm orange peel, no pith; pinch of salt.",
  "1. Toast beans dry over medium heat 2 min, shaking, till fragrant, not smoking.",
  "2. Add all to a pan; bring just to a simmer, hold uncovered at lowest heat 25 min; top up 100 ml hot water if below half.",
  "3. Rest 5 min; leave pan in the room. Refresh once: add 250 ml hot water, simmer 10 min.",
  "Scent: espresso melted into vanilla-bean custard, cocoa beneath, orange-cardamom sparkle above; plush, never bitter or sugary.",
  "Safety: never boil dry or leave unattended; keep from children/pets. Do not drink or apply to skin; discard after.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
