// Entrypoint for The 3-Minute Barista Cold Brew Concentrate Formula:
// writes one cold brew concentrate recipe to /output/entry.txt.
// Gate: UTF-8 text of 1-180 characters, so the recipe stays terse
// while naming grams, grind, steep, dilution and the secret.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for precision within the cap: filtered water and an
// explicit fridge-steep, traded against "cover" and "first".
// 178 characters, 179 with the trailing newline.
const recipe =
  "100g coffee (coarse, sea-salt size)+800g cold filtered water (1:8). " +
  "Stir, fridge-steep 16h. Paper-strain; don't squeeze. " +
  "Dilute 1:1 on ice. Secret: sift fines out: no bitterness.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n");
