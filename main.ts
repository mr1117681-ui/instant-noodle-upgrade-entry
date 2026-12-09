import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Instant Noodle Pack, One Genius Upgrade.
// One plain-text sentence (1-180 chars): the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
// The entry is written to the harness output directory only, never next
// to this file, so the grader finds it at /output/entry.txt.
// The entry commits to ONE upgrade only: the jammy six-minute egg.
// No list of additions, no hedging — one clear best move, with a concrete
// name (Indomie), time (midnight / 2 a.m.) and place (Jakarta ramen bar).
const entry =
  "Drop a jammy six-minute egg into your midnight Indomie, its golden yolk melting into the broth until the 59-cent pack tastes like a Jakarta ramen bar at 2 a.m.";

// The gate requires 1 to 180 characters of UTF-8 text.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry is ${entry.length} characters, must be 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Exactly the sentence, no trailing newline: the gate counts characters.
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
