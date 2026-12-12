// One-bar excuse: a tired router accounts for the connection it let go.
// Deterministic and offline: the same line comes out on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

const line =
  "You asked one bar to carry 14 devices, 3 video calls, and your dignity, so I dropped the one I could.";

function check(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

function main(): void {
  check(line);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, line, "utf8");
}

main();
