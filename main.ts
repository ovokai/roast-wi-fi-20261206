// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single brutal roast of my own Wi-Fi to /output/entry.txt.
// Zero dependencies: Node standard library only.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Step 1: Decide where the output goes.
// The grader sets MAKEFUN_OUTPUT_DIR; locally we fall back to an
// "output" folder next to this script so a plain `node main.ts` works.
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || path.join(scriptDir, "output");

// Step 2: The roast itself — one line, aimed at my own Wi-Fi.
// It has full bars everywhere, a real connection in exactly one corner,
// and the nerve to blame the walls when it drops a call.
const LINE =
  "My Wi-Fi has full bars in every room and a connection in exactly one — it lies to my face, then drops the call and blames the walls.";

// Step 3: Check the line is legal before writing anything.
// The gate wants UTF-8 text of 1 to 180 characters, not only whitespace.
const length = [...LINE].length;
if (length < 1 || length > 180) {
  throw new Error(`Roast line is ${length} characters; the gate allows 1 to 180.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Roast line must not be only whitespace.");
}
if (LINE.includes("\n")) {
  throw new Error("Roast line must be a single line.");
}

// Step 4: Make sure the output directory exists.
// mkdir recursive creates it (and any parents) and is a no-op if it is
// already there, so this never fails on a second run.
mkdirSync(OUT_DIR, { recursive: true });

// Step 5: Clear only the CONTENTS of the output directory.
// The grader mounts OUT_DIR itself, so we never remove or chmod the
// directory — we delete what is inside it, one entry at a time.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(path.join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 6: Write the roast as the single output file, entry.txt.
// One line plus a trailing newline, encoded as UTF-8.
const outFile = path.join(OUT_DIR, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");

// Step 7: Make the output file world-readable.
// The grader reads it as an unprivileged user, so it needs 0644.
chmodSync(outFile, 0o644);

// Step 8: Say what we did, so a human running this by hand can see it.
// Stdout is only a report; the graded artifact is entry.txt itself.
console.log(`Wrote ${length}-character roast to ${outFile}`);
