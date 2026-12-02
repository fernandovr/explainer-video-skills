# Handwriting Strategies

## Stroke data is not font outline data

A conventional font stores filled letter shapes. Converting those outlines to SVG paths gives contour boundaries, not the single centerline motion of a pen. A letter such as O may have an outer and inner contour; a letter such as A may contain multiple contours. Revealing those contours can look like tracing a shape rather than writing a letter.

For authentic handwriting, use centerline stroke data with a known pen order. The source should specify:
- glyph advance width
- stroke path geometry
- stroke order
- pen lifts
- optional entry and exit positions
- baseline, x-height and cap height

## Build a limited glyph set first

For a short custom title, author only the required glyphs and punctuation. Keep a consistent baseline, stroke width, slant, spacing and marker nib. Reuse those paths for repeated letters.

Do not build an entire alphabet before a pilot proves the visual style. Portuguese accents and punctuation need deliberate coverage; do not silently substitute an unaccented glyph.

## Timing

Allocate time by path length and reading importance, not by character count alone. A long connected stroke may need more time than a compact glyph. Use one timeline and stable glyph IDs. The marker hand follows the current path point and lifts between disconnected strokes.

## Fallback hierarchy

1. Supplied stroke-font or authored centerline glyph paths.
2. A limited authored glyph set for the exact title.
3. SVG/font outline reveal with an explicit note that it is an outline effect.
4. Simple type-on when only text timing is required.

## Licensing and reliability

Keep font and stroke-data licenses with the assets. Do not copy a full third-party font dataset into the project without reviewing its license, size and provenance. Do not add a framework solely to solve one title animation.
