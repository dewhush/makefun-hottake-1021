// make.fun program/v1 entry for the "Hot Take" bounty: one unhedged sentence on AI coding agents,
// held in LINE, self-checked against the bounty's gate, and written to
// <MAKEFUN_OUTPUT_DIR ?? "/output">/entry.txt as a single line of UTF-8.
//
//   node main.ts                          # grader: writes /output/entry.txt
//   MAKEFUN_OUTPUT_DIR=/tmp/hottake-out node main.ts
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Agent-written tests are generated from the code they're checking, so a green suite from an AI proves consistency, not correctness.";

const MAX_CHARS = 199;
const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`LINE must be 1..${MAX_CHARS} characters, got ${chars}: ${JSON.stringify(LINE)}`);
}
if (/[\n\r]/.test(LINE)) {
  throw new Error(`LINE must be a single line (no \\n or \\r): ${JSON.stringify(LINE)}`);
}
if (LINE.trim() === '') {
  throw new Error('LINE must not be only whitespace');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, LINE, { encoding: 'utf8', mode: 0o644 });
chmodSync(file, 0o644);

console.log(LINE);
console.log(`length: ${chars} characters`);
