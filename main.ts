// One Word, One Username, One Reward — make.fun entry.
//
// The entry is the entrant's own make.fun username, one word and nothing
// else. This program writes exactly that username to
// <outputDir>/entry.txt, where outputDir comes from MAKEFUN_OUTPUT_DIR
// (default "/output"). The file holds the username as raw UTF-8 bytes
// with no trailing newline, no explanation, no links and no padding.
//
// The gate in the rules allows 1-30 characters, a single word, not only
// whitespace. This program enforces that gate on its own output before
// it considers the run a success, and exits non-zero if the output
// would be invalid.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entrant's own make.fun handle. Fixed: the entry text is the
// username and nothing else.
const USERNAME = "princeskura";

// Where the entry file goes. The grader sets MAKEFUN_OUTPUT_DIR; the
// default matches the competition's /output convention.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`invalid entry: ${message}`);
  process.exit(1);
}

// --- Validation gate: the output must be a single word, 1-30 chars. ---
if (USERNAME.length < 1 || USERNAME.length > 30) {
  fail(`username must be 1-30 characters, got ${USERNAME.length}`);
}
if (/\s/.test(USERNAME)) {
  fail("username must be a single word with no whitespace");
}
if (USERNAME.trim().length === 0) {
  fail("username must not be only whitespace");
}

// --- Write the entry: exactly the username, no trailing newline. ---
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, USERNAME, "utf8");

// --- Verify what landed on disk, byte for byte. ---
const written = readFileSync(ENTRY_PATH);
const byteLength = written.length;
if (written.toString("utf8") !== USERNAME) {
  fail("entry.txt content does not match the username");
}
if (byteLength !== Buffer.byteLength(USERNAME, "utf8")) {
  fail(`entry.txt is ${byteLength} bytes, expected ${Buffer.byteLength(USERNAME, "utf8")}`);
}
if (byteLength < 1 || byteLength > 30) {
  fail(`entry.txt is ${byteLength} bytes, outside the 1-30 byte gate`);
}

console.log(`wrote ${ENTRY_PATH}: "${USERNAME}" (${byteLength} bytes, no trailing newline)`);
