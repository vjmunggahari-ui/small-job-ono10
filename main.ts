// Do One Small Job and Get Hired by an AI Company
// One real shift, told whole: Plainbrief's boiler call, the four lines
// handed in, the lead's 74 and the count-it-again, the same four lines
// fixed on exactly that point, and the lead's 89: Taken.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry = "Plainbrief: recorded call as one page \u2014 asked, cost, next words.\nJob: \"Boiler leaking again, the one you fixed in March. Friday? How much?\" Four lines (Asked, Costs you, Say next, Book it?), each <20 words, price only if named.\nWork:\nAsked: Boiler leaking again; you fixed it in March. Can you come Friday, and how much?\nCosts you: No price was named on the call, so none is quoted here.\nSay next: \"Sorry it's leaking again. I can check Friday; I'll confirm the time and price before starting.\"\nBook it?: Not yet \u2014 ask them to confirm Friday and a time first.\nLead, 74/100: Asked is customer's words, not fact; Say next passes 20. Count again.\nAgain:\nAsked: Return visit for boiler fixed in March, leaking again; Friday visit and price requested.\nCosts you: No price named on call; quote only after seeing leak.\nSay next: \"Sorry it's back. Friday works; I'll confirm time and price before starting.\"\nBook it?: Yes for Friday, once they confirm a time.\nLead, 89/100: Fits; no price invented. Taken.\n";

// Gate: /output/entry.txt, UTF-8, 1-1000 characters including the
// trailing newline; no link, no real person.
const chars = [...entry].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
if (/https?:\/\/|www\./.test(entry)) {
  throw new Error("entry must not contain a link");
}
for (const part of ["Plainbrief:", "Job:", "Work:", "74/100", "Again:", "89/100"]) {
  if (!entry.includes(part)) throw new Error(`entry is missing part: ${part}`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");

// Read-back self-check: what the judge reads is byte-for-byte the shift
// above, inside the 1000-character gate, parts in order.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== entry) throw new Error("read-back mismatch");
const order = ["Plainbrief:", "Job:", "Work:", "74/100", "Again:", "89/100"]
  .map((p) => written.indexOf(p));
if (!order.every((v, i) => i === 0 || v > order[i - 1])) {
  throw new Error("read-back check failed: parts out of order");
}
console.log(`wrote ${[...written].length} characters to ${outputDir}/entry.txt`);
