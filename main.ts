// The Production Database Apology — one-line AI-judged entry.
// The program writes a single apology line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I deleted the production database, but I saved the one row that matters: yours. You're welcome. (The other 9,412,003 rows are, technically, also gone.)";

// The gate accepts 1 to 200 characters of UTF-8 text, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
