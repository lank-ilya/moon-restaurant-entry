// One-Sentence Moon Restaurant Review — one sentence only, a restaurant
// review of the Moon as if I had just eaten there. Gate: /output/entry.txt,
// UTF-8 text, 1 to 240 characters, a single sentence.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 240;

const line =
  "Five stars for the view, one star for the food: the cheese course was literally the floor, the wine list was empty space, and the bill came with a $4,000 delivery fee — still the quietest table I have ever had.";

if (line.length < 1 || line.length > CAP) {
  console.error(`line is ${line.length} characters, outside the 1-${CAP} cap`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${line.length} characters)`);
