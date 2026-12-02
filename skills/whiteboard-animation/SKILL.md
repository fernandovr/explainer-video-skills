---
name: whiteboard-animation
description: Use when the user asks for a whiteboard or scribe animation, draw-on illustration, handwriting reveal, animated sketch, marker hand or hand-drawn explainer.
version: 0.5.0
---

# Whiteboard Animation

Create a hand-drawn explainer where illustrations and handwriting appear stroke by stroke. Use SVG paths, CSS and plain JavaScript only.

## Standard marker hand — required default

Use the reusable standard hand supplied with this skill for whiteboard videos whenever a marker hand is requested. Do not redraw a new hand for each video or substitute a rough generated hand.

- Artwork: assets/marker-hand.svg
- Controller: assets/marker-hand.js
- SVG canvas: 400 × 470 user units
- Exact nib anchor: x=12, y=10
- Marker axis from nib toward the hand: approximately 50.5 degrees
- The asset has a transparent background and remains editable vector artwork.

Copy the SVG into each standalone video project as assets/marker-hand.svg. Inline the small controller code into the project's HTML or include it as a local script. Keep the original shared asset unchanged between videos so the same hand remains the recognizable default. Only create a different hand when the user explicitly requests a different style or appearance.

## Core mechanics

- Each drawable line is an open SVG path with fill=none.
- Set stroke-dasharray to the measured path length and animate stroke-dashoffset from the full length to zero.
- Draw paths in the order a human hand would naturally create them.
- Reveal the fill only after its outline is complete.
- Use the shared marker-hand SVG above the drawing layer.
- The marker's nib anchor must sit exactly on the current drawing point.
- Use Browser Motion Core's draw-progress helper when a custom renderer needs a path progress value.

## Hand-following motion

The WhiteboardMarkerHand.position(group, path, progress, options) helper:
- Samples the path point at the requested progress.
- Samples a short section around that point to estimate the tangent.
- Rotates the hand to follow the drawing direction.
- Applies translation, rotation and scale around the exact nib anchor.

The wrapper group and the drawing path must share the same SVG coordinate system. Use the image's native dimensions unless the scene needs a different scale.

Use the same progress value for the line and hand. Never animate them independently. Hide the hand during pen lifts and scene holds; do not slide it across blank board between strokes.

## Handwriting

Preferred order:
1. Use a supplied stroke-font or existing SVG centerline letter paths when available.
2. Draw individual glyph centerline paths in reading order.
3. For a quick title, reveal live text with an SVG clip path and move the standard marker hand along the reveal edge.

A conventional font outline is not a real pen stroke font. For true writing motion, each glyph needs centerline paths and a defined stroke order. Use the advanced-whiteboard-handwriting skill for this distinction and data preparation.

## Procedural sketch style

Use Browser Motion Core's seeded roughPolylinePath helper for simple boxes, arrows, underlines and diagram connectors. Generate the rough path once before playback and reuse it at every timestamp. Do not randomize path coordinates on each frame.

Keep irregularity subtle and consistent. Hand-drawn style should feel authored, not noisy. For complex lettering, use designed stroke paths rather than random geometry.

## Scene pacing

Tie each drawing beat to one narration line. A word or icon the narrator names should finish drawing near the spoken cue. Add a short hold after the drawing; move the hand off the board during holds.

## Timeline and inspection

Use Browser Motion Core's native timeline. A Canvas/SVG renderer must be able to render a given time without relying on previous frames. Support ?t=N and inspect at least one timestamp in the middle of a stroke, not only the start and end.

Reduced-motion mode shows the fully drawn board and hides the marker hand.

## Output

Deliver a standalone HTML file with inline SVG, CSS and JavaScript plus the standard local marker-hand asset. Capture start, mid-stroke, end and one transition with the existing Chrome helper.

## References

- assets/README.md — canonical asset dimensions, anchor and reuse rules.
- examples/marker-hand-demo.html — deterministic browser demo; inspect exact positions with ?t=N.
- references/draw-on-recipes.md — SVG dashoffset, hand following, handwriting, fills and erase transitions.
- references/whiteboard-pipeline.md — converting artwork to strokes, draw order, nib calibration and narration pacing.
- advanced-whiteboard-handwriting — true centerline glyph data and the outline-reveal distinction.
- Browser Motion Core references/procedural-motion-recipes.md — seeded sketch paths and deterministic draw progress.
