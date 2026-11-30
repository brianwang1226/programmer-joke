// The One-Liner Room: Funniest Programmer Joke — make.fun entry.
// A code review comes back with 47 comments; 46 of them say "nit:".
// The last one is from the author himself, three years ago, asking
// why he wrote it that way. Deterministic, stdlib only, no network,
// no reads outside this file.

import * as fs from "node:fs";
import { join } from "node:path";

// The entry: one line of programmer comedy. Three beats: the pile of
// comments, the 46 nits, then the twist — the last comment is mine,
// from 2023, and it is the only one that asks a real question.
const ENTRY =
  "47 code-review comments. 46 say 'nit:'. The last is mine, from 2023: 'why write this?'";

// Kit gate (competition.yaml): UTF-8 text, 1-140 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
function reject(reason: string): never {
  console.error(`entry rejected by local gate: ${reason}`);
  process.exit(1);
}

const size = [...ENTRY].length;
if (ENTRY.trim() === "") reject("entry is blank");
if (size < 1 || size > 140) reject(`${size} chars (must be 1-140 chars)`);

// One line, one joke: a newline anywhere would hand the judge two
// lines instead of one.
if (ENTRY.includes("\n")) reject("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY, "utf8");

// Read back and compare byte for byte: a partial or empty write must fail
// loudly rather than hand the judge a truncated line.
const back = fs.readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  reject(
    `entry mismatch after write: wrote ${JSON.stringify(ENTRY)} ` +
      `but read back ${JSON.stringify(back)}.`,
  );
}

console.log(`wrote ${size} characters to ${outPath} (verified)`);
