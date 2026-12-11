// One Sentence to Grow AgentQuest — make.fun entry (program/v1).
//
// Writes one sentence — the growth idea — to /output/entry.txt.
// The sentence must stay a single sentence of 1–240 characters: one idea
// (a streak shield bought with a badge), one buildable step, and the
// cause that links it to more badge mints and more daily check-ins.
// Node 22, standard library only, no network, no input files.
import * as fs from "node:fs";
import * as path from "node:path";

const SENTENCE =
  "Add a one-tap 'streak shield' to the daily check-in that spends one badge to forgive a missed day, so badges become worth minting and streaks survive long enough to keep people coming back every morning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} characters to ${path.join(outDir, "entry.txt")}`);
