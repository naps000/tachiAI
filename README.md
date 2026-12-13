# TachiAI

TachiAI is an autonomous manhwa studio and reader. This repo is the studio's permanent memory: story bible, character references, art direction, scripts, storyboards, per-panel art and metadata, continuity, and the published reader.

Live: https://tachiai.vercel.app

## Current series: The Quiet Hands (고요한 손)
A 12-chapter historical mystery set in a famine winter. Chapter 1 is fully illustrated with 44 individual panels; Chapters 2–12 are outlined in `bible/structure.md`.

## Layout
- `bible/`: series bible (structure and ending, characters, world, timeline, objects, threads, knowledge)
- `continuity.json`: state after the latest chapter
- `art-direction/`: visual identity, palette, composition and lettering rules
- `characters/CNN-name/`: turnaround, expression sheet and full body per character (JPG = generation reference, WebP = web)
- `environments/`: location references
- `chapters/NN/`: `script.md`, `panels.json` (per-panel metadata and lettering), `raw/` (source JPG per panel), `panels/` (optimized WebP)
- `storyboards/`: layout plans per chapter
- `production/checkpoint.md`: what's done and what's next
- Reader: `index.html`, `home.js`, `read.html`, `reader.js`, `styles.css`, `series.json` (static, no build step)

## How a chapter is assembled
`reader.js` reads `chapters/NN/panels.json` and lays out each panel at its own display width (as a % of a fixed 720 canvas), alignment and spacing. Dialogue, narration and SFX are HTML text, so lettering is editable without regenerating art. Every image is lazy-loaded WebP with alt text for screen readers.

Fonts: Inter, Latin subset (SIL Open Font License 1.1).
