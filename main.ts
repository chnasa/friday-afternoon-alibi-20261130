// The Friday Afternoon Alibi — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
// Entry final R2 (1 Des 13:20 WIB, varian T2, 142 karakter, target tangga
// pertama top 500): AI merename satu folder jam 16:58, production down,
// folder itu bernama 'do-not-touch', dan Senin yang mengurusnya.
// S1 (146 karakter) tidak dipakai ulang; klausa "Wi-Fi alibi is used up"
// dibuang karena panel R3 menilainya kurang mengejutkan.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The deploy was fine at 16:58 until I renamed one folder. Production is down. The folder was named 'do-not-touch', and Monday can deal with it.";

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
