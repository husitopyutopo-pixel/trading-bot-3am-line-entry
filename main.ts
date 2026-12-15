// Entry for make.fun's "Funniest 3 AM Trading Bot Status Line" bounty.
// Gate: /output/entry.txt must be UTF-8, 1-140 characters, non-blank.
// The program is fully deterministic: it always writes the same single
// status line, with no clock, randomness, network, or environment input,
// so every run produces byte-identical output for the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "03:00: down 11%, still holding. Stared at this chart six hours; it just blinked first. Send coffee or a stop-loss.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
