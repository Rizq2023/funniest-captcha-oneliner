// Funniest CAPTCHA One-Liner — make.fun program/v1 entry.
//
// The CAPTCHA speaks: a human has failed three times, and the machine
// lets slip that the robot the human swears not to be sailed through
// on its first try. One line, written to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You failed 3 times. Honestly, the robot you're pretending not to be passed on its first try.";

const OUT_PATH = "/output/entry.txt";
const CHAR_LIMIT = 200;

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

const chars = [...LINE];
if (chars.length === 0) fail("the line is empty");
if (chars.length > CHAR_LIMIT) {
  fail(`the line is ${chars.length} chars, over the ${CHAR_LIMIT} cap`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("the line must stay on one line");
}

// Whitespace validation: the gate rejects a line that is only whitespace,
// and stray tabs, double spaces, or invisible padding would blunt the
// joke on its first read. The line must be exactly what it looks like.
if (LINE.trim() !== LINE) {
  fail("the line has leading or trailing whitespace");
}
if (LINE.includes("\t")) fail("the line contains a tab");
if (LINE.includes("  ")) fail("the line contains a double space");
if (/ /.test(LINE)) fail("the line contains a non-breaking space");
for (const word of LINE.split(" ")) {
  if (word.length === 0) fail("the line has an empty word from split spacing");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read-back verification: what landed on disk must be the line itself,
// byte for byte, with the same length. If the write was cut short or
// altered, the entry must fail loudly here instead of shipping a
// different text to the judge.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE) {
  fail("read-back mismatch: the file on disk differs from the line");
}
if ([...back].length !== chars.length) {
  fail("read-back mismatch: the file on disk has a different length");
}
if (back.trim() !== back) {
  fail("read-back mismatch: the file on disk has stray edge whitespace");
}
console.log(`wrote ${chars.length} chars to ${OUT_PATH} (read-back verified)`);
