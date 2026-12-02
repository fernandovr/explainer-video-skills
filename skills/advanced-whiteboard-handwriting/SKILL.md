---
name: advanced-whiteboard-handwriting
description: Use when the user needs convincing stroke-by-stroke handwriting, animated lettering, marker writing or a scribe effect beyond a simple text mask.
version: 0.1.0
---

# Advanced Whiteboard Handwriting

Create believable handwriting reveals while distinguishing real pen-stroke animation from a simple outline reveal. Use SVG paths, local assets and plain JavaScript only.

## Choose the correct technique

1. True stroke font: each glyph is stored as one or more centerline paths in natural pen order. This is the preferred technique for a convincing marker-writing animation.
2. Authored glyph paths: create a small reusable set of vector strokes for the characters that are actually needed.
3. Outline reveal: use a font outline or SVG text with a clip path. This reveals the shape of letters but does not reproduce the order in which a person writes them.
4. Simple type-on: reveal characters at a controlled cadence when handwriting realism is not essential.

Do not describe a font outline as a real stroke font. A filled glyph outline can have several contours and holes; drawing its boundary is not the same as tracing a pen centerline.

## Data model

Represent a word as ordered glyph records. Each glyph stores its character, advance width, optional spacing, and an ordered array of SVG centerline paths. Each path has a draw duration and optional pen-lift gap. Preserve reading order, punctuation, accents and kerning.

## Timing

- Measure each stroke path after SVG layout.
- Reveal each path with stroke-dashoffset from full length to zero.
- Move the marker tip using getPointAtLength from the same progress value.
- Add short pen lifts between strokes and glyphs.
- Use measured narration duration to pace words.
- Keep a hold after important words; hide the marker hand while holding.
- When a marker hand is shown, reuse the canonical asset from whiteboard-animation/assets/marker-hand.svg and its marker-hand.js controller. Do not create a second visual style for the same project series.

## Browser constraints

No font conversion package, npm dependency, handwriting API, remote font service or external animation library. Use supplied or locally authored stroke data. If no suitable stroke data exists, choose an honest outline reveal or type-on fallback.

## Reference

- references/handwriting-strategies.md — stroke data, font-outline limitations, glyph timing and a safe fallback path.
