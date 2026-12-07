# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/smakmostacker-coder/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/smakmostacker-coder/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

An entry for the make.fun contest "Best AI Video Formula for Animation — Lock Character, Sound & Quality" ($2.00, closes 2026-12-07 23:30 WIB). The program `main.ts` (Node 22, standard library only, no network, no randomness) deterministically writes one compact, repeatable AI-animation formula to `/output/entry.txt` — a prompt template, toolchain, and per-scene prompts for Milo the Orange Cat and the Rain Lantern, with concrete locks for character (sheet + seed 424242 + one `--cref` still, pasted verbatim into every scene), sound (rain loop at −18 dB, piano 72 BPM, one recorded meow sample, one voice per character), and quality (9:16, 24 fps, Pixar-style 3D, motion 0.4, soft warm light).

## The entry

> FORMULA: [CHAR SHEET] + [ACTION] + [LIGHT] — Pixar-style 3D, 9:16, 24fps, motion 0.4. 1) CHARACTER LOCK: sheet 'Milo, small orange tabby, big green eyes, blue knitted scarf', seed 424242, one --cref still, pasted verbatim into every scene prompt. 2) TOOLS: Midjourney stills, Kling 2.1 image-to-video, ElevenLabs one voice per character, CapCut assembly. 3) SCENES (Milo & the Rain Lantern): S1 Milo walks through gentle rain, lantern unlit, slow dolly-in; S2 lantern flares warm gold, rain turns to sparkles, camera holds; S3 Milo shares the light with friends under one big umbrella, slow pull-back. 4) SOUND LOCK: rain loop -18dB under all, piano 72 BPM, Milo's meow from one recorded sample, same voice every line. 5) QUALITY LOCK: one style string in every prompt, soft warm light, no shake; render S1 first, approve, reuse its seed + ref for S2–S3; if a frame drifts, re-render that scene only with the same seed.

919 characters, single line, ends with a period — inside the competition gate (UTF-8 text, 1–1000 characters, not whitespace-only).

## How to run

```sh
node main.ts
# writes /output/entry.txt (or $OUTPUT_PATH when set)
```

`main.ts` validates the gate itself before writing: non-blank, single line, no tabs or control characters, at most 1000 characters, ends with punctuation.

## License

MIT — see [LICENSE](LICENSE).
