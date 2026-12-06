// Quantum One-Liner Sprint — a quantum computer, in its own words.
// Writes exactly one line (<= 280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I live in a superposition of every possible state, which is just a fancy way of saying I can't commit to anything — including this sentence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
