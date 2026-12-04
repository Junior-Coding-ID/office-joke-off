// SPDX-License-Identifier: MIT
// office-joke-off: copies the locked one-sentence joke to /output/entry.txt.
// Node standard library only. The entry is located relative to this file,
// so the program works no matter which directory it is started from.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const joke = readFileSync(join(folder, "entry.txt"), "utf8");

// Gate from the bounty: exactly one sentence, 1-199 characters.
if (joke.length < 1 || joke.length > 199) {
  throw new Error(`entry is ${joke.length} characters, outside the 1-199 gate`);
}
const stops = [...joke].filter((ch) => ch === ".").length;
if (stops !== 1 || !joke.endsWith(".")) {
  throw new Error(`entry must be exactly one sentence (found ${stops} full stops)`);
}
if (joke.includes("\n") || joke.includes("\r") || joke.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(
  `wrote /output/entry.txt (${joke.length} chars, ${Buffer.byteLength(joke, "utf8")} bytes)`,
);
