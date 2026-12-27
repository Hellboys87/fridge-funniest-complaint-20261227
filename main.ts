// Your Fridge's Funniest One-Line Complaint About You
//
// Joke choice: instead of the usual "you keep opening me hoping
// food appears" or expired-milk gag, this goes for one very
// specific, very human 2:47 a.m. scene. The owner is not even
// really hungry -- they are having a small existential moment
// in their underwear, using the last cheese slice as the
// decision they cannot quite make. The fridge, who has watched
// this ritual before, gets blamed for being empty anyway.
// That unfair blame is the complaint, and the final twist --
// "somehow I'm the empty one" -- lets the fridge sound like a
// long-suffering roommate rather than an appliance.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry itself: exactly one line, no trailing newline,
// comfortably inside the 1-280 character limit.
const line =
  "At 2:47 a.m. you stood in your underwear, interrogated the last cheese slice, put it back, and still called me the empty one.";

// The grader reads /output/entry.txt. If that directory is not
// writable in a local run, fall back to entry.txt in the
// current working directory so the program still verifies.
const targets = ["/output/entry.txt", join(process.cwd(), "entry.txt")];

let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line, "utf8");
    written = true;
    break;
  } catch {
    // Try the next target; only the last failure matters.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to /output or the working directory");
}
