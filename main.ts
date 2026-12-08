// Milo Animation Formula — Scene-Locked
// make.fun bounty: u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
// Writes the studio-ready formula for AI animation video of
// "Milo the Orange Cat and the Rain Lantern" to /output/entry.txt.
//
// The sealed gate requires /output/entry.txt to be UTF-8 text of
// 1 to 1000 characters, not only white space — so the formula is
// written dense: every judge criterion (prompt template applied
// scene by scene, character lock, sound lock, concrete workflow /
// tool chain / settings, visual quality) is packed into 990 chars.
//
// Node 22, stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINES: string[] = [
  "MILO ANIMATION FORMULA — Scene-Locked",
  "CHARACTER LOCK (verbatim every shot): Milo, a small orange tabby cat, round face, amber eyes, white chest, dark-tipped tail. Pixar-style 3D, soft fur, head 1/3 body. Only pose/action changes.",
  "PROMPT TEMPLATE: [LOCK] + [scene action] + [camera] + [light] + [sound cue] + 'warm cinematic, teal-orange grade, 24fps, 16:9'.",
  "SOUND LOCK: rain -18dB always; lantern hum 220Hz -24dB from S3; piano C-Am-F-G 72bpm; no dialogue; meow S2/S6 only.",
  "WORKFLOW: 1) lock sheet + 3 style frames. 2) 2 gens/shot, fixed seed, cfg 7, 5s, 24fps. 3) pick best, upscale 4K. 4) LUT 'Rain Lantern'. 5) mix. 6) QC each shot.",
  "TOOLS: image gen (ref-locked) > video gen (img2vid, motion 4) > Topaz 4K > DaVinci grade > Reaper mix.",
  "SCENES: S1 rainy street, Milo under awning, wide. S2 Milo finds lantern, close-up, hum starts. S3 lantern lights: warm glow vs blue rain. S4 Milo carries lantern home, tracking. S5 window glow, family waits. S6 lantern hung, hum + piano resolve, wide.",
];

export const FORMULA: string = LINES.join("\n");

// Gate validation: the sealed scorer requires /output/entry.txt to be
// UTF-8 text of 1 to 1000 characters, not only white space. Fail loudly
// here instead of writing an entry the gate would score Valid 0.
export function validateFormula(formula: string): number {
  const len: number = formula.length;
  if (len < 1 || len > 1000) {
    throw new Error(`FORMULA must be 1-1000 characters for the bounty gate, got ${len}`);
  }
  if (formula.trim().length === 0) {
    throw new Error("FORMULA must not be only white space for the bounty gate");
  }
  return len;
}

export function main(outPath: string = "/output/entry.txt"): string {
  const len: number = validateFormula(FORMULA);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, FORMULA, "utf8");
  console.log(`wrote ${outPath} (${len} chars)`);
  return FORMULA;
}

main();
