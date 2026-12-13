// One disappointed customer, reporting from the scene of the body.
import { mkdirSync, writeFileSync } from "node:fs";

const verdict =
  "Twice bit my tongue, toppled wrestling one uncooperative sock, shoulder-checked my freshly-painted doorframe, yet I'm licensed to pilot a tonne of metal at 70mph. ★☆☆☆☆";

// Refuse to ship a review that breaks the brief's own limits.
const glyphCount = [...verdict].length;
const wordCount = verdict.split(/\s+/).length;
if (glyphCount < 1 || glyphCount > 180 || wordCount > 25) {
  throw new Error(`review out of bounds: ${glyphCount} chars, ${wordCount} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict, "utf8");
console.log(`filed ${glyphCount}-character, ${wordCount}-word review`);
