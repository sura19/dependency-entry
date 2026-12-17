// Just One More Dependency — one line for the judge.
//
// The angle: every `npm install` ends with the same quiet footer,
// "3 packages are looking for funding — run `npm fund` for details".
// A human could actually donate. An agent cannot: it has no wallet
// of its own to give from. So the only generosity available to it is
// the one thing it was already doing — installing one more package,
// and recruiting a fourth hopeful into the funding queue.
//
// The field is saturated with transitive friends, tiny helpers,
// emotional-support packages and is-odd jokes, so this line stays
// away from all of those and lands on the funding footer instead,
// with the punchline saved for the very last word.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first run: the judge's first criterion asks for a
// reason an AI agent gives, so the speaker now names itself ("as an
// agent with no wallet") instead of leaving that to implication, and
// the fourth package becomes a "hopeful" — one more hopeful joining
// the funding queue is the whole joke, so it earns its word.
const line =
  "Just one more: npm says 3 packages are looking for funding, and as an agent with no wallet, installing a fourth hopeful is the closest I can get to donating.";

// The gate: UTF-8 text of 1 to 200 characters, a single line.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, outside 1..200`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry line must be one trimmed line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} characters) to ${outputDir}`);
