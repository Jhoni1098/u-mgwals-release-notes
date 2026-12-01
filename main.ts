// Release Notes From Real Life — make.fun bounty u-mgwals-release-notes-from-real-life-d5b2f040
// The program writes exactly one changelog line for an everyday human habit
// to /output/entry.txt. Gate: 1 to 160 characters, not only white space.
// No trailing newline, so the count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line: the "haha" that arrives three days late, when the
// conversation is already dead. Brutally honest, specific, and formatted
// as a real release note — version, change, and a post-mortem in one breath.
const LINE =
  "v1.9.0 — Replied \"haha\" to a message from Tuesday. It is now Friday. The conversation was pronounced dead at the scene.";

// Self-check the gate before writing, in one named check so the rule is
// stated once and enforced once: 1 to 160 characters, a single line, not
// only white space. Fail loudly instead of emitting an invalid entry.
function checkGate(line: string, maxChars: number): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > maxChars) {
    throw new Error(`Line is ${chars.length} chars, gate is 1-${maxChars}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error(`Line fails the gate: ${JSON.stringify(line)}`);
  }
}

checkGate(LINE, 160);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
