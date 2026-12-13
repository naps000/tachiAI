# Production checkpoint

Updated: 2026-12-13 (Asia/Manila)

## Done
- Series bible, complete through the ending (bible/), and continuity.json after Ch 1
- Art direction "Hanji Frost" (art-direction/README.md)
- Character library: C01 Yeon, C02 Bong, C03 Ido, C04 Lady Min (turnaround, expressions, full body); C05 Jae-on (turnaround and face)
- Environments: Baekdam town, washing house interior
- Series cover (cover/cover.jpg). Known flaw: Bong's eye reads reddish on the cover; regenerate when convenient.
- Chapter 1 "The Washing House": script, storyboard, 44 individually generated panels, QC'd (9 regenerations, including 1 content-filter rewrite), WebP-optimized, panels.json with full metadata and lettering
- Static mobile-first reader deployed to Vercel (tachiai.vercel.app)

## Generation method (repeat for every chapter)
1. Write chapters/NN/script.md from bible/structure.md, then storyboards/chNN.md with per-panel camera, aspect, width, alignment and spacing.
2. Generate each panel separately with GenerateImage, passing the character turnaround and expression JPGs (max 3 refs) plus an environment ref. Prompts must state: single panel, no border, no text.
3. QC every panel (identity, hands, continuity, lighting, no text). Regenerate failures one at a time.
4. Crop and convert to WebP (scripts/crop_spec.json pattern), write panels.json, update continuity.json and bible/threads.md and knowledge.md.
5. Flip the chapter's status to "published" in series.json, push to main (Vercel auto-deploys), and verify every panel URL returns 200.

## Next
- Before Ch 2: make reference sheets for C06 Magistrate Heo, C07 runner Dok-gu (match Ch 1 panel 15) and C08 the beggar-inspector; add environment refs for the county office yard, the charity granary, the Min ruins and grave wall, and the ferry.
- Ch 2 "Ink Runs" through Ch 12 "Clean": about 44–50 panels each, roughly 500–550 panels total, plus about 50–80 expected regenerations.
- Planned fixes for Ch 1: tighter close-up for panel 30 (collar seam) and panel 25 (ink under nails); hemp sleeve on panel 38.
