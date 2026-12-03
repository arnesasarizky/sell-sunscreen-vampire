import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line that sells sunscreen to a vampire: a first-person
// confession with a concrete number, built on the vampire's real
// problem (daylight) instead of a coffin, mirror or garlic joke.
const LINE =
  "SPF 100 let me attend my daughter's noon wedding: four hours in daylight, zero combustion, and I cried at the vows instead of bursting into flames.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}

// Log the length so a run's output shows the gate was respected.
console.error(`entry.txt: ${LINE.length} characters`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
