// Local tests for the Milo Animation Formula entry.
// Runs main.ts (twice, for determinism) and verifies /output/entry.txt
// against the sealed gate: UTF-8 text, 1-1000 characters, not only
// whitespace — plus content checks for every judge criterion.
// Usage: node test.mjs   (exit 0 = all pass)

import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";

const OUT = "/output/entry.txt";
let passed = 0;
let failed = 0;

function check(name, ok, detail = "") {
  if (ok) {
    passed++;
    console.log(`PASS ${name}`);
  } else {
    failed++;
    console.log(`FAIL ${name}${detail ? " — " + detail : ""}`);
  }
}

function runMain() {
  execFileSync("node", ["main.ts"], { stdio: "pipe", cwd: import.meta.dirname });
}

// 1. program runs cleanly (first run)
let ran = true;
try {
  runMain();
} catch (e) {
  ran = false;
  console.log(String(e.stdout ?? e.stderr ?? e));
}
check("main.ts runs without error", ran);
check("output file exists", existsSync(OUT));

const text = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
const buf = existsSync(OUT) ? readFileSync(OUT) : Buffer.alloc(0);

// 2. gate: UTF-8, 1-1000 chars, not only whitespace
check("output is valid UTF-8", buf.toString("utf8") === text);
check("output length 1-1000 chars", text.length >= 1 && text.length <= 1000, `got ${text.length}`);
check("output is not only whitespace", text.trim().length > 0);
check("output has no trailing newline (exact length)", text === text.trimEnd(), `length ${text.length}`);

// 3. exact expected length (formula as designed)
check("output length is 990 chars", text.length === 990, `got ${text.length}`);

// 4. determinism: second run produces byte-identical output
runMain();
const text2 = readFileSync(OUT, "utf8");
check("deterministic across runs", text === text2);

// 5. judge criteria present
const NEED = [
  ["title names the story", "MILO ANIMATION FORMULA"],
  ["prompt template section", "PROMPT TEMPLATE:"],
  ["character lock section", "CHARACTER LOCK"],
  ["cat design locked", "orange tabby cat"],
  ["proportions locked", "head 1/3 body"],
  ["sound lock section", "SOUND LOCK:"],
  ["rain consistent", "rain -18dB always"],
  ["lantern hum consistent", "lantern hum 220Hz"],
  ["music direction", "piano C-Am-F-G 72bpm"],
  ["workflow section", "WORKFLOW:"],
  ["tool chain section", "TOOLS:"],
  ["concrete settings", "fixed seed, cfg 7"],
  ["scene-by-scene S1", "S1 rainy street"],
  ["scene-by-scene S2", "S2 Milo finds lantern"],
  ["scene-by-scene S3", "S3 lantern lights"],
  ["scene-by-scene S4", "S4 Milo carries lantern home"],
  ["scene-by-scene S5", "S5 window glow"],
  ["scene-by-scene S6", "S6 lantern hung"],
  ["visual quality / grade", "teal-orange grade"],
  ["aspect + frame rate", "24fps, 16:9"],
];
for (const [name, needle] of NEED) check(name, text.includes(needle), `missing ${JSON.stringify(needle)}`);

// 6. structure: one section per line, 7 lines
check("output has 7 lines", text.split("\n").length === 7, `got ${text.split("\n").length}`);

console.log(`\n${passed} passed, ${failed} failed (length ${text.length} chars, ${text.trim().split(/\s+/).length} words)`);
process.exit(failed === 0 ? 0 : 1);
