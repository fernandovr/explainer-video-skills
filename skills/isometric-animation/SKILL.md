---
name: isometric-animation
description: Use when the user asks for an isometric illustration or animation, a 2.5D scene, stacked layers, exploded diagrams, axonometric buildings, product layers or dimensional infographic.
version: 0.3.0
---

# Isometric (2.5D) Animation

Create a dimensional scene with a consistent axonometric projection. The default implementation is SVG polygons, CSS transforms and plain JavaScript, designed to remain light on CPU-only computers.

## Projection

For a true isometric ground plane:
- The X and Y axes appear at approximately +30° and -30° from horizontal.
- The vertical axis remains vertical.
- The three world axes are separated by 120°.
- Keep parallel edges parallel; do not accidentally introduce perspective shrink.

A common 2:1 dimetric illustration uses a 2:1 screen slope. It is not mathematically true isometric; choose it intentionally when matching a pixel-art or game-art style.

## Preferred construction

- Use SVG polygons for top, left and right faces.
- Keep each object in a named SVG group.
- Define object geometry in a small JavaScript data structure so repeated blocks share dimensions and shading.
- Set one fixed light direction and derive face brightness consistently.
- Use CSS transforms only for simple cards, panels or scene layers.
- Use Canvas 2D for small procedural accents when SVG becomes cumbersome.
- Do not use WebGL, 3D desktop software, external 3D engines or build systems.

## Animation grammar

- Stack builds bottom-up.
- Exploded views move parts along the scene's depth axis, then reseat them precisely.
- Connectors reveal after the objects they explain.
- Camera drift is very subtle; avoid making the projection appear to rotate into perspective.
- Use consistent delays and easing so the whole scene feels built from one system.

## Deterministic timeline

Use Browser Motion Core's native timeline. For every object, calculate the transform from the scene's seconds-based playhead. Support ?t=N and inspect start, mid-build, exploded state and final assembly.

Reduced-motion mode shows the fully assembled final scene without animation.

## Output

Deliver one standalone HTML project with inline SVG/CSS/JS. Keep object shapes as editable vectors and avoid rasterizing unless requested.

## Reference

- references/isometric-recipes.md — projection math, SVG faces, grids, stacked layers, exploded views and lightweight camera-like movement.