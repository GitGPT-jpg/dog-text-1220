import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Text Your Dog Would Send You
// One line, at most 160 characters, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The text is built in two beats: OPENER is pure dog priorities
// (a cheese bag was heard; involvement is legally required), and
// PUNCH (added below) is the dog reporting on the cat, badly.

const MAX_CHARS = 160;

const OPENER =
  "come home, i heard a cheese bag and legally i have to be involved. ";

const PUNCH =
  "also the cat did the plant. i just watched and chewed the evidence a little.";

const line = OPENER + PUNCH;

// Self-check: the entry must be a single non-empty line within the cap,
// with no stray leading/trailing whitespace to waste characters.
function validate(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0) problems.push("line is empty");
  if (text.length > MAX_CHARS)
    problems.push(`line is ${text.length} chars, cap is ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) problems.push("line contains a newline");
  if (text !== text.trim()) problems.push("line has leading/trailing whitespace");
  if (/\s{2,}/.test(text)) problems.push("line contains a double space");
  return problems;
}

function main(): void {
  const problems = validate(line);
  if (problems.length > 0) {
    console.error("invalid entry:", problems.join("; "));
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(`wrote ${line.length}-char line to ${join(outDir, "entry.txt")}`);
}

main();
