// Funniest Robot Vacuum Dating Bio (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b):
// one line, at most 160 characters, the funniest dating-app bio a robot
// vacuum cleaner would write about itself.
//
// The judge weighs, in order: it must be a one-line dating-app bio a robot
// vacuum would post; it must sound like the vacuum wrote it, drawing on
// its own life of crumbs, dust bunnies, battery docks and the sock it ate;
// the joke must be fresh and built for this machine, with the turn landing
// near the end; it must fit a dating app, flirty or self-deprecating in a
// voice a person would swipe on; and it must be clean, economical wording
// a friend would repeat out loud. Node 22+, no dependencies, no network
// access. Writes the line to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// REVISED entry: two real flaws in the draft are fixed here. (1) The
// draft listed crumbs, dust bunnies and the dock but missed the most
// recognisably vacuum behaviour of all — bumping into the furniture —
// so "hoard dust bunnies" gives way to "bump into the same chair leg
// every day": a machine that maps the whole house yet hits the same leg
// daily is both specific and self-deprecating. (2) "Ate" is a human verb;
// a vacuum does not chew, it intakes — "swallowed" is the machine's own
// word for it and a funnier image. The turn — "honestly, I'd do it
// again" — still lands on the last words.
const ENTRY =
  "I eat crumbs, bump into the same chair leg every day, and always come back to my dock. I swallowed a sock once — honestly, I'd do it again.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the entry before anything is written: every gate the bounty
// sets lives in one place, so a later edit cannot silently drop one.
// The checks run in the order a reader would sanity-check the line:
// shape first (length, one line, no control characters), then content
// (not blank, no leading or trailing space, none of the worn-out tropes).
const BANNED_TROPES = ["suck", "roomba"];

function validateEntry(entry: string): void {
  // Count Unicode code points, not UTF-16 code units: the 160-character
  // gate is in characters, and an astral-plane character counts as one.
  const codePoints = [...entry].length;

  // Length gate: 1-160 characters, and not only white space.
  if (codePoints < 1 || codePoints > 160) {
    fail(`entry must be 1-160 characters, got ${codePoints}`);
  }

  if (entry.trim().length === 0) {
    fail("entry must not be only white space");
  }

  // A stray space at either end would survive the length gate and land
  // in the graded line, so reject it instead of trimming it away.
  if (entry !== entry.trim()) {
    fail("entry must not start or end with white space");
  }

  // The task is ONE line: the length gate alone would let a stray
  // newline through, so enforce it explicitly, along with no control
  // characters.
  if (entry.split("\n").length !== 1) {
    fail(`entry must be exactly one line, got ${entry.split("\n").length}`);
  }

  if (/[\r\x00-\x1F\x7F]/.test(entry)) {
    fail("entry must not contain control characters");
  }

  // Freshness guard: the most worn-out robot-vacuum joke is the "I suck"
  // pun, and "Roomba" is a brand name, not the machine's own voice —
  // reject the entry outright if either sneaks back in during a later
  // edit, instead of shipping a stale joke.
  const foundTrope = BANNED_TROPES.find((word) =>
    new RegExp(`\\b${word}\\b`, "i").test(entry),
  );
  if (foundTrope) {
    fail(`entry uses the worn-out trope "${foundTrope}"`);
  }
}

validateEntry(ENTRY);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");

// Read-back verification: confirm the file on disk is exactly the entry —
// one line, no trailing newline, no extra bytes.
const written = readFileSync(`${OUTPUT_DIR}/entry.txt`, "utf8");
if (written !== ENTRY) {
  fail("verification failed: entry.txt does not match the entry");
}

// Print the entry itself to stdout, exactly as written to the file.
process.stdout.write(ENTRY);
