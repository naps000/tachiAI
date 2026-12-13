# Art Direction — "Hanji Frost"

An original look for The Quiet Hands: confident ink linework with tapered brush-like strokes over soft painterly cel shading, with a subtle hanji (mulberry paper) grain. Winter is the default emotional temperature, and warmth is rationed.

## Palette
- Bone white #EDE8DF: snow, shrouds, page background
- Frost slate #8A97A6 and deep slate #2E3842: shadows, night, official cloth
- Ink #15171A: line, reader background
- Persimmon red #D2552F: the ONLY warm accent (Yeon's thread, fire, lanterns, blood). If it appears, it means something.
- Min plum #5B2A4A: the House of Min (curtains, Lady Min's silk)

## Line and light
- Line weight is heavier on silhouettes and thinner inside forms. Faces stay clean, with expression carried by the eyes.
- Light comes cold from windows (blue) or warm from braziers and lanterns (orange). A face lit by both means inner conflict.
- No glamour gloss, no bloom spam, no generic AI "epic" lighting.

## Composition principles (extracted, not copied)
- **Cinematic reveals** (the craft Solo Leveling is known for): build with small, tight panels and withheld information, then release with a full-width or borderless image after deliberate empty space. Used in Ch 1 at the body reveal (panels 17–18) and the scar (37–38).
- **Silhouette and restraint** (Legend of the Northern Blade's strength): a strong figure-ground read, limited palette, and white space treated as snow and air. Used in panels 2–3 and 34.
- **Psychological negative space** (The Boxer): small panels floating in large empty gutters, cropped faces, silence. Used in panels 7, 19–20, 29 and 39.
- **Scroll pacing** (Omniscient Reader's Viewpoint): information timed to the thumb, with text placed in gutters so the reader lingers on a beat before the next image. Narration sits outside the art.
- **Atmosphere as emotion** (The Horizon): muted color, weather as feeling, long silent runs. The Scene D washing ritual runs nearly wordless.

## Webtoon layout rules
- The canvas width is fixed at 720 (scaled to the device). Panel dimensions are NOT fixed.
- Every panel declares its own aspect, display width (as a % of canvas), alignment and spacing in panels.json.
- Fast beats get tight spacing (4–8). Dread and revelation get long gaps (56–72).
- No equal-height strip stacks. Alternate wide, tall, small and offset panels.
- Borderless panels are used for memory, reveals and the establishing splash.
- Never generate a page or strip composite. Every panel is its own illustration.

## Lettering
- Lettering is HTML/CSS over or beside the art and fully editable in panels.json.
- Speech: white rounded balloon with a tail toward the speaker. Thought: dashed, soft. Whisper: dashed, smaller, italic. Narration: bone-white caption with serif type. SFX: heavy condensed letters with an ink stroke, overlaid.
- Prefer gutters and negative space, and never cover faces or the key clue.
