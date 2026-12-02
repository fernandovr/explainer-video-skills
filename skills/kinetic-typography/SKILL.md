---
name: kinetic-typography
description: Use when the user asks for animated text, kinetic typography, lyric-style videos, cinematic titles, moving headlines, word-based motion graphics, typography reveals, or text synchronized to narration or music.
version: 0.2.0
---

# Kinetic Typography

Create visually expressive typography-led motion using standalone HTML, CSS, SVG and plain JavaScript. No animation frameworks, packages, build tools or external render software.

## Visual direction

- Treat type as the main image, not a subtitle pasted over a background.
- Use a clear hierarchy: one dominant phrase, optional supporting line, restrained metadata.
- Build rhythm from word groups, line breaks, scale, weight, tracking and negative space.
- Use per-word or per-character motion only when it improves meaning. Avoid effects that reduce readability.
- Design each beat as a strong frozen composition as well as a moving sequence.

## Implementation

- Prefer HTML elements for text and CSS transforms/opacity for movement.
- Use SVG text only when vector geometry, clipping, masks or path-based layouts are essential.
- Use Browser Motion Core assets/motion-primitives.js for deterministic stagger order and plain-text splitting.
- Split only plain-text elements; do not destroy nested emphasis, links or semantic markup. Preserve whitespace, punctuation, accents and an accessible reading label.
- Use Element.animate() through BrowserMotionTimeline; do not use a third-party timeline.
- Keep one timeline for all text, background shapes and decorative elements.
- Make ?t=N render a deterministic frame for inspection.
- Use a seeded random origin only when the design needs a controlled scatter; never use unseeded randomness.

## Common motion vocabulary

1. Masked rise: a word moves vertically through an overflow-hidden line.
2. Tracking reveal: letters spread from tight to readable tracking.
3. Scale punctuation: a single important word grows while surrounding copy dims.
4. Split and recombine: words move into separate columns, then align into one statement.
5. Type-on: reveal characters at a controlled cadence; avoid simulating a blinking cursor unless it is part of the design.
6. Word replacement: use matched text boxes so different-length words do not cause layout jumps.
7. Center-out stagger: reveal words or letters from the semantic focal point, preserving a stable line layout.

## Audio synchronization

Use the audio manifest when narration or music is supplied. Store cue times in seconds in one data array and use those values for typography beats. Do not estimate timing independently for every element.

The optional Colab audio workflow can generate narration WAV files, but it is not required for text-only motion. Sound effects are optional and follow the motion-sound-design skill; never trigger audio from a screenshot seek.

## Output

- Default: one self-contained HTML file plus any user-supplied media assets.
- Optional video: record the complete composed page with user-initiated Chrome tab capture where practical. Detect MIME support and do not promise MP4.
- Inspect start, mid-word, phrase-change and end stills with the existing Chrome screenshot helper.
- Honor reduced motion by rendering a readable static title composition.

## Reference

- Browser Motion Core references/procedural-motion-recipes.md — text splitting, stagger direction and fixed-seed variation.
