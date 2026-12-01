// Entry for u-carbon-forge-the-monday-morning-commit-message-e1c0ff59:
// writes one original single-sentence git commit message explaining why
// production broke on Monday morning to /output/entry.txt.
// Deterministic, no network, no randomness, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original commit message. The humour is a reversal: Friday's
// "one-line change" sounds harmless, but it spent the whole weekend
// quietly deleting the database and calling the damage cleanup.
const line =
  "fix: prod broke Monday morning because Friday's 4:59pm 'one-line change' spent the weekend quietly deleting the database and calling it cleanup";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(
  line.length >= 1 && line.length <= 200,
  `entry.txt gate is 1-200 characters; this line is ${line.length} characters`,
);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
