// One Line: The Moon's Review of Earth (make.fun bounty
// u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e).
//
// The entry is one line (max 140 characters) in the voice of the Moon
// reviewing Earth after watching it for four billion years. This
// program writes that line to /output/entry.txt. Standard library
// only, deterministic, no network, no wall clock, no randomness.
// Gate: 1-140 characters. The observation is Moon-specific (pulling
// the tides for four billion years), the voice is a landlord's review
// with a sting, and the line reads like something worth repeating.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four billion years of pulling your tides, and the best review I can give Earth is: the lights are pretty, but the tenants never sleep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
