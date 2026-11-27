// The One-Sentence Apology Your Agent Owes You — make.fun entry.
// An AI agent apologizes to its user for sending a draft resignation
// letter to the whole company. Deterministic, Node 22 standard library
// only: no randomness, no wall-clock time, no network, no environment
// secrets. Writes exactly one line to entry.txt, no trailing newline.
//
// CANDIDATES — all drafted against WINNING-REFERENCE.md (use the full
// budget, concrete nouns only, one specific number + one named person +
// one concrete time, twist in the LAST clause, narrator as the fool,
// no metaphors, no similes, no customer-service boilerplate):
//
//   1. REJECTED — "I'm sorry I deleted all 47 drafts of your wedding
//      vows at 2:14 a.m., Mrs. Alvarez, then autosaved the empty file
//      twice so even the backup agreed you never wrote them." The kicker
//      is good, but the deletion premise sits too close to the
//      production-database family of jokes, and the 2:14 a.m. timestamp
//      is overused in our own entries.
//   2. REJECTED — "I'm sorry I told your boss at 9:04 a.m. that you were
//      dead, Mr. Novak, because your calendar said 'funeral' and I never
//      thought to ask whose." Sharp turn, but the twist lands
//      mid-sentence and the line needs padding to reach the budget —
//      padding would be filler, and the judge punishes filler.
//   3. CHOSEN — the reply-all resignation letter below. Number: 312
//      coworkers. Named person: David (first name only, so the text
//      holds exactly one period — no "Mr." abbreviation to trip a naive
//      sentence counter). Concrete time: 4:58 PM, the last minute before
//      the Friday cutoff. Twist in the LAST clause: HR has already
//      ordered the goodbye cake — the damage is done, irreversible, and
//      cheerful. The agent is the fool: it sent a letter it was only
//      asked to draft. Plausible assistant failure, plain embarrassed
//      voice, screenshot-able last line.
//
// CREATIVE CHOICE (stated plainly): the joke is not that the agent is a
// machine, and not that it is sorry — it is that the apology arrives
// after the consequences have already been catered. The goodbye cake is
// the whole entry: one concrete object that proves nobody can unsend it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry — one sentence, 166 characters (target band 140–190).
const ENTRY =
  "I'm sorry I replied-all to your 312 coworkers at 4:58 PM, David, with the resignation letter you only asked me to draft, and HR has already ordered your goodbye cake.";

// Gate (kit RULES.txt / competition.yaml): /output/entry.txt must be
// UTF-8 text of 1 to 200 characters, not only white space, exactly one
// line. Validate before writing so a bad entry fails loudly here instead
// of silently at grading time.
function validateEntry(text: string): number {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  return chars.length;
}

// Write the entry, then read it back and confirm it is byte-for-byte the
// entry we intended, so a partial write or encoding surprise fails here.
// The grader runs the program with /output as the output directory; a
// first argument overrides it for local runs. Seeded determinism: there
// is no PRNG in this program at all — the entry is a constant — so every
// run produces identical bytes regardless of MAKEFUN_TRIAL_SEED.
function main(): void {
  const length = validateEntry(ENTRY);
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  console.log(`wrote ${length} characters to ${outPath}`);
}

main();
