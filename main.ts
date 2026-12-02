// Late Again: Funniest One-Line Excuse — make.fun entry (program/v1).
//
// The task: write a single line, under 160 characters, that is the
// funniest possible excuse for turning up late to work, to
// /output/entry.txt. The gate is a sealed scorer: UTF-8 text, 1 to 159
// characters, not only whitespace. A judge model then compares entries
// two at a time against its published brief:
//
//   1. reads as an excuse for being late to work, funny in one line;
//   2. earns its laugh in the words themselves, no setup, no explanation;
//   3. keeps a straight face — something a person would actually say to
//      a boss while stretching the truth as far as it will go;
//   4. finds a premise the rest of the field will not use — not the
//      alarm, the traffic or the dog;
//   5. stays tight, nothing bolted on just to fill the line.
//
// The line below was picked by local judging (see the bounty's
// SUBMISSIONS.md): six candidates were generated inside the char gate,
// hard-filtered (kicker test, no puns, no cliché shapes, no explained
// joke, register = a late-to-work excuse spoken to a boss), then
// compared against three top-decile calibration lines. Every survivor
// won on criterion 1 — the calibration lines are confessions and
// error logs, not excuses — so the pick fell to kicker sharpness and
// premise originality. The winner's premise (a face-recognition lift
// that has already decided you arrived) is one the field is unlikely
// to use, and its last clause overturns the setup: the lift does not
// strand you, it helpfully takes you to the roof to wait for yourself.
//
// Deterministic by construction: one fixed string, no input, no
// network, no clock, no randomness. Two runs write the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry. 115 characters, one line, no trailing newline in the file.
const ENTRY =
  "The office lift recognised my face and decided I had already arrived, so it took me to the roof to wait for myself.";

// The gate, checked before writing so a bad line fails loudly here
// instead of silently scoring 0 on the server.
function assertGateOk(line: string): void {
  const chars = [...line].length; // code points, matching the scorer's count
  if (chars < 1 || chars > 159) {
    throw new Error(`entry is ${chars} characters, gate is 1-159`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

assertGateOk(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what was written and refuse to exit cleanly if it differs:
// the grader runs the program twice and compares bytes, so a write
// that silently truncated or re-encoded the line must fail here.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match the entry after write");
}
