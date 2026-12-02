---
name: motion-template-library
description: Use when planning reusable scene patterns, motion-graphics templates, consistent explainer production, or a repeatable visual system for multiple videos.
version: 0.1.0
---

# Motion Template Library

Use a curated set of reusable scene patterns to improve production speed without making every video look identical. Templates are recipes for structure and timing, not mandatory visual skins.

## Template contract

Each template defines:

- A stable ID and the communication problem it solves.
- Required inputs and optional visual assets.
- The primary visual event and supporting motion.
- A suggested duration range and hold point.
- Allowed variations in layout, palette, typography, camera and transition.
- A static final state that remains readable.

Build templates with HTML, CSS, SVG, Canvas 2D and plain JavaScript. Use Browser Motion Core for timing and deterministic seeking.

## Selection

Choose a template because it explains the current idea clearly. Do not choose it only because it is visually impressive. Prefer one dominant motion pattern per scene and one primary visual event at a time.

## Adaptation

Change at least two meaningful dimensions when adapting a familiar template: composition, metaphor, visual material, reveal order, camera framing, color logic, typography or pacing. Do not merely recolor the same scene.

## Data and timing

Keep scene content as explicit data. Template timing uses absolute seconds and must render directly at any requested timestamp. Avoid stateful animation loops, cumulative transforms and non-seeded random variation.

## Performance and portability

- No HyperFrames, GSAP, anime.js, Remotion, Node, npm or package installation.
- Keep templates small and composable.
- Prefer SVG/DOM; use Canvas only when it meaningfully reduces complexity.
- Inline the selected helper code in standalone deliverables.
- Do not load a complete template catalog into a video when only one pattern is needed.

## Reference

- references/template-catalog.md — the initial curated patterns and their variation controls.
