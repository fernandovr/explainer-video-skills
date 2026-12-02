---
name: wrapped-video
description: Use when the user asks for a personalized recap, year-in-review, Spotify Wrapped-style video, data-driven story, top-X summary or one video per data row.
version: 0.3.0
---

# Wrapped Video

Turn structured data into a short, personalized, shareable video using one reusable browser-native HTML template. No React, Remotion, Node packages, bundlers or desktop editor.

## Non-negotiables

1. Every name, number, label and claim comes from the supplied data.
2. Validate the data before rendering; do not invent missing values.
3. The design must look strong when paused, because viewers may screenshot individual scenes.
4. The same input data must produce the same visual output and timing.
5. Keep the source HTML/CSS/JS and data editable.

## Data contract

Use a plain JSON array or object embedded in the generated HTML. Each record should contain a stable record ID, display name and optional handle, year or reporting period, required numerical metrics, optional ranked lists and optional palette/accent values.

Validate required fields with plain JavaScript before starting. Treat absent optional data explicitly; do not render undefined, NaN or fabricated zeroes.

## Scene grammar

Choose 5-7 scenes and arrange them as a crescendo:
1. Intro: name and period.
2. First personal insight.
3. Ranked top-X list.
4. Pattern or comparison.
5. Biggest number as the climax.
6. Personalized superlative.
7. Share card that holds still for at least two seconds.

Use second person where appropriate so the recap feels personal. Keep one main number or thought per scene.

## Browser implementation

- HTML/CSS for scene layout and typography.
- SVG for charts, bars, rings and decorative shapes.
- Plain JavaScript for data binding, number formatting, sequencing and state.
- Use Intl.NumberFormat for locale-aware numbers.
- Drive all scenes from Browser Motion Core's timeline.
- Avoid timers, Math.random() in render loops and external dependencies.
- Keep portrait 9:16 as the default share format unless requested otherwise.
- Respect the safe area: avoid placing critical text under platform UI near the top and bottom.

## Per-record export

The deliverable is a browser project plus validated input data. For video export, offer a user-initiated record action for one record at a time, or a controlled batch sequence only when Chrome permits the resulting downloads.

For the complete HTML/CSS/SVG composition, use user-initiated Chrome tab capture with `getDisplayMedia()` and MediaRecorder. The user must select the current tab in the browser picker. For a Canvas-only scene, `canvas.captureStream()` is an alternative, but it does not capture the rest of the HTML page. Detect the actual supported format. Do not claim MP4 when the browser reports only WebM. If MP4 is mandatory, use the interactive Colab conversion notebook after downloading the WebM.

## Verification

Capture representative frames for one record before exporting the full set. Check exact values and names, ranking order, number formatting, safe margins, frozen-frame readability and record-specific accent/copy.

Do not build the separate browser-based QA interface yet. Use the current Chrome screenshot/contact-sheet workflow.

## References

- references/scene-grammar.md — story arc, scenes and safe-area rules.
- references/browser-scene-recipes.md — vanilla JavaScript scene components and browser recording.