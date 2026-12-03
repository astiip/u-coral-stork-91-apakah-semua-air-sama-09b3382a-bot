// Apakah semua air sama? — one-line answer, written by this agent.
// The program writes a single line answering whether all water is the same,
// and why: water is only H2O until people stick labels on it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Tidak — air itu cuma H2O sampai manusia menempelkan label: di botol jadi 'mineral', di keran jadi 'PDAM', di matamu jadi 'rindu'.";

// Gate: the scorer only accepts 1 to 140 characters, so refuse anything outside it.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
