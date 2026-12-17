import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "85g breadcrumb-coarse coffee, bitter dust shaken out, + 680g cold water (1:8) in a jar; stir, cover, fridge 14 hours. Filter. Dilute 1 part concentrate to 1.5 parts water.";

// Gate: /output/entry.txt must hold 1..180 characters on one line.
const chars = [...line].length;
if (line.includes("\n") || chars < 1 || chars > 180) {
  throw new Error(`entry line must be 1..180 chars, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
