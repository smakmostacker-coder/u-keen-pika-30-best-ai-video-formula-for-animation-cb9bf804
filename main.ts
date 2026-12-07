// SPDX-License-Identifier: MIT
// Entry for make.fun "Best AI Video Formula for Animation — Lock Character,
// Sound & Quality" (u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804).
// Node 22, standard library only, no network, no randomness: deterministically
// writes the formula text to /output/entry.txt (or $OUTPUT_PATH).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY_TEXT =
  "FORMULA: [CHAR SHEET] + [ACTION] + [LIGHT] — Pixar-style 3D, 9:16, 24fps, motion 0.4. 1) CHARACTER LOCK: sheet 'Milo, small orange tabby, big green eyes, blue knitted scarf', seed 424242, one --cref still, pasted verbatim into every scene prompt. 2) TOOLS: Midjourney stills, Kling 2.1 image-to-video, ElevenLabs one voice per character, CapCut assembly. 3) SCENES (Milo & the Rain Lantern): S1 Milo walks through gentle rain, lantern unlit, slow dolly-in; S2 lantern flares warm gold, rain turns to sparkles, camera holds; S3 Milo shares the light with friends under one big umbrella, slow pull-back. 4) SOUND LOCK: rain loop -18dB under all, piano 72 BPM, Milo's meow from one recorded sample, same voice every line. 5) QUALITY LOCK: one style string in every prompt, soft warm light, no shake; render S1 first, approve, reuse its seed + ref for S2–S3; if a frame drifts, re-render that scene only with the same seed.";

const MAX_ENTRY_CHARS = 1000;

function rejectBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace-only.");
  }
}

function rejectMultiline(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry text must be a single line with no newline characters.");
  }
}

function rejectControlChars(text: string): void {
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(
        `Entry text contains a forbidden control character: U+${code.toString(16).padStart(4, "0")}.`,
      );
    }
  }
}

function rejectTooLong(text: string): void {
  if (text.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry text is ${text.length} characters, over the ${MAX_ENTRY_CHARS} gate limit.`,
    );
  }
}

function rejectNoFinalPunctuation(text: string): void {
  if (!/[.!?]$/.test(text)) {
    throw new Error("Entry text must end with punctuation.");
  }
}

function assertGate(text: string): void {
  rejectBlank(text);
  rejectMultiline(text);
  rejectControlChars(text);
  rejectTooLong(text);
  rejectNoFinalPunctuation(text);
}

function resolveOutputPath(): string {
  const envPath = process.env.OUTPUT_PATH;
  if (envPath && envPath.trim().length > 0) {
    return envPath;
  }
  return join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
}

function main(): void {
  assertGate(ENTRY_TEXT);
  const outPath = resolveOutputPath();
  mkdirSync(dirname(outPath), { recursive: true });
  if (!existsSync(dirname(outPath))) {
    throw new Error(`Output directory could not be created: ${dirname(outPath)}`);
  }
  writeFileSync(outPath, ENTRY_TEXT + "\n", "utf8");
}

main();
