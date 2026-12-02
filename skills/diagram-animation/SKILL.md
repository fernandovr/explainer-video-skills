---
name: diagram-animation
description: Use when the user asks to animate a diagram, flowchart, architecture map, sequence diagram, process, data chart, route or visual explanation step by step.
version: 0.4.0
---

# Diagram & Data Animation

Make structure and data understandable by revealing one visual idea at a time. Deliver standalone HTML with inline SVG/CSS and plain JavaScript.

## Core visual order

Reveal in this order unless the story requires otherwise:
1. Nodes or chart structure.
2. Connections, arrows or data flow.
3. Labels and annotations.
4. Active state or final result.

Highlight the active element and keep surrounding context visible but quieter. Hold each meaningful step long enough to understand.

## SVG-first implementation

- Draw architecture, process and sequence diagrams with SVG.
- Keep node positions, labels and edges in explicit data arrays.
- Use stroke-dasharray / stroke-dashoffset for connector reveals.
- Use Browser Motion Core's draw-progress helper for custom SVG renderers.
- Use SVG markers for arrowheads and keep marker orientation consistent.
- Use HTML text labels when they need responsive wrapping; use SVG text when coordinates must be tied to map geometry.
- Use seeded rough paths only for an intentional hand-drawn visual treatment.
- Use Canvas only for effects more efficient to draw there.
- Avoid D3, Framer Motion, animation libraries and remote charting dependencies.

## Animated charts

- Bars: animate transform or height from zero to the actual value.
- Lines: use an SVG path with measured length and stroke-dashoffset.
- Count-ups: interpolate numeric values using the master timeline seconds.
- Scatter plots: position points from data values; reveal labels only when useful.
- Preserve exact data values. Never round or fabricate numbers silently.

## Morphing and geometry

A shape morph can communicate a real state change when the source and target outlines are compatible. Use sampled SVG paths only when their direction, start point and open/closed state match. Otherwise prefer a cut, mask reveal or crossfade.

## Timeline and seek

Use Browser Motion Core's native BrowserMotionTimeline. Every moving node, connector, label and chart value must derive from one seconds-based timeline. Canvas renderers must draw from scratch at the supplied time.

Include a ?t=N seek parameter and set window.__ready = true after fonts and local images are ready. prefers-reduced-motion should show the completed diagram.

## Output contract

- One standalone index.html with inline SVG, CSS and JavaScript.
- Optional local data JSON when a dataset is large or needs to remain editable.
- Capture start, midpoint, major reveal steps and final state with the packaged Chrome helper.
- Use the contact-sheet helper for a quick visual overview.
- Do not use external map, chart or diagram services unless explicitly requested.

## Reference

- references/diagram-and-chart-recipes.md — native SVG, CSS and JavaScript recipes for diagrams, connectors and charts.
- Browser Motion Core references/procedural-motion-recipes.md — fixed-seed sketch geometry and compatible path morphs.
