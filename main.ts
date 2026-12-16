// The Printer's Defence — one line, spoken by the printer itself.
// The excuse: three labels disagreed about how urgent this was,
// and the printer simply believed the document's own first page.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;

const LINE =
  'You wrote "urgent" in the subject, "final" in the filename, and "draft" on page one. I believed page one.';

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) throw new Error("entry is empty");
  if (trimmed.length > MAX_CHARS)
    throw new Error(`entry is ${trimmed.length} chars, over the ${MAX_CHARS} cap`);
  if (trimmed.includes("\n")) throw new Error("entry must be one line");
  // C1 of the brief: the printer speaks for itself, first person.
  if (!/\bI\b/.test(trimmed)) throw new Error("entry must be first person");
  return trimmed;
}

function main(): void {
  const entry = validate(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
}

main();
