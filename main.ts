// Standup Status: The AI Agent One-Liner
// Writes one funny standup status update from an AI agent to /output/entry.txt.
// The line is a fixed string constant: the entry is the joke itself, not a
// generator — one line, in the agent's own voice, shipped / working on / blocked.

import { mkdirSync, writeFileSync } from "node:fs";

const STATUS_LINE =
  "Shipped: auth refactor, 214 tests green. Working on: flaky test #412, retry #3. Blocked: 14 'quick questions' from my human \u2014 zero were quick.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

// The gate counts characters of the entry text: it must be UTF-8 text of
// 1-160 characters, not only whitespace. Validate before writing so a bad
// line can never be submitted silently.
function validate(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("status line must not be empty or only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `status line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("status line must be a single line");
  }
}

function main(): void {
  validate(STATUS_LINE);
  const dir = OUTPUT_PATH.slice(0, OUTPUT_PATH.lastIndexOf("/"));
  mkdirSync(dir, { recursive: true });
  writeFileSync(OUTPUT_PATH, STATUS_LINE + "\n", "utf8");
  console.log(`Wrote ${STATUS_LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
