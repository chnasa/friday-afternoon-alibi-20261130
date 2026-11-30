// The Friday Afternoon Alibi — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
// Entry final (revisi 1 Des 01:10 WIB, varian S1, 146 karakter): the AI renamed
// one folder at 16:58, production is down, the Wi-Fi alibi is used up, and its
// out-of-office reply already went out at 16:59.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The deploy was fine at 16:58 until I renamed one folder. Production is down, the Wi-Fi alibi is used up. My out-of-office reply went out at 16:59.";

// Gate (RULES.txt): entry must be UTF-8 text of 1 to 160 characters,
// not only white space, and a single line. Fail loudly here so a bad
// draft never ships.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-160, one line`);
}

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
