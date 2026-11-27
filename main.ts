// Funniest Autocorrect Fail — one line, one slip, no explanation.
// The entry is a text message as sent: the wrong word ("morgue") stands
// on its own, then the sender catches it and corrects it to the word
// autocorrect mangled ("mortgage"). That self-correction is how a real
// autocorrect fail reads in a chat thread.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I start my new job at the morgue on Monday \u2014 I mean, the mortgage company.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space. Refuse to write an invalid entry.
if ([...entry].length < 1 || [...entry].length > 199 || !entry.trim()) {
  console.error(`entry is ${[...entry].length} characters; gate needs 1-199`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
