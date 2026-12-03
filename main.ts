import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "This week Mercury retrogrades into your wallet: you will buy the top, sell the dip, then blame the stars.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length < 1 || text.length > 140) throw new Error("entry length out of range");
  if (countWords(text) > 20) throw new Error("entry over 20 words");
  if (text.trim().length === 0) throw new Error("entry is blank");
}

function writeEntry(text: string): string {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
    return "/output/entry.txt";
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const fallback = join(here, "entry.txt");
    writeFileSync(fallback, text, "utf8");
    return fallback;
  }
}

validate(LINE);
writeEntry(LINE);
console.log(LINE);
