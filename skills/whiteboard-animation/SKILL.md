---
name: whiteboard-animation
description: Use when the user asks for a whiteboard or scribe animation, draw-on illustration, handwriting reveal, animated sketch, marker hand or hand-drawn explainer.
version: 0.3.0
---

# Whiteboard Animation

Create a hand-drawn explainer where illustrations and handwriting appear stroke by stroke. Use SVG paths, CSS and plain JavaScript only.

## Core mechanics

- Each drawable line is an open SVG path with fill=none.
- Set stroke-dasharray to the measured path length and animate stroke-dashoffset from the full length to zero.
- Draw paths in the order a human hand would naturally create them.
- Reveal the fill only after its outline is complete.
- Use one marker-hand asset for the entire composition if a hand is requested.
- Calibrate the nib location in SVG coordinates and keep it attached to the path tip.

## Hand-following motion

For a path length L and progress p:
- strokeDashoffset = L * (1 - p).
- getPointAtLength(L * p) returns the drawing tip.
- Position the marker hand using that tip minus the calibrated nib offset.

Use the same progress value for the line and hand. Never animate them independently.

## Handwriting

Preferred order:
1. Use a supplied stroke-font or existing SVG letter paths when available.
2. Draw individual glyph paths in reading order.
3. For a quick title, reveal live text with an SVG clip path and move the hand along the reveal edge.

Keep handwriting faster than illustration strokes, but readable. Avoid loading remote fonts by default.

## Scene pacing

Tie each drawing beat to one narration line. A word or icon the narrator names should finish drawing near the spoken cue. Add a short hold after the drawing; move the hand off the board during holds.

## Timeline and inspection

Use Browser Motion Core's native timeline. A Canvas/SVG renderer must be able to render a given time without relying on previous frames. Support ?t=N and inspect at least one timestamp in the middle of a stroke, not only the start and end.

Reduced-motion mode shows the fully drawn board and hides the marker hand.

## Output

Deliver a standalone HTML file with inline SVG, CSS and JavaScript plus any local hand asset. Capture start, mid-stroke, end and one transition with the existing Chrome helper.

## References

- references/draw-on-recipes.md — SVG dashoffset, hand following, handwriting, fills and erase transitions.
- references/whiteboard-pipeline.md — converting artwork to strokes, draw order, nib calibration and narration pacing.