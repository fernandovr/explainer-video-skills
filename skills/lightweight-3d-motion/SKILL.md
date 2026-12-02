---
name: lightweight-3d-motion
description: Use when the user asks for lightweight 3D-looking motion, pseudo-3D product scenes, isometric objects, layered depth, exploded product illustrations, floating cards, or dimensional web animations on low-powered hardware.
version: 0.2.0
---

# Lightweight 3D Motion

Create dimensional visuals without a 3D desktop application, WebGL renderer, GPU requirement or local installation. The default toolkit is CSS 3D transforms, SVG geometry and Canvas 2D.

## Preferred techniques

1. CSS 3D transforms: use perspective, rotateX, rotateY, translateZ and nested transform containers for cards, devices, panels and simple objects.
2. SVG extrusion: construct front, side and top faces as polygons. Use consistent light direction and face brightness.
3. Isometric projection: project 2D coordinates into a fixed axonometric grid; keep axes and object orientation consistent.
4. Layered illustration: build product parts as SVG groups with depth offsets, then animate an exploded/reassembled state.
5. Canvas 2D: draw low-count particles, soft shadows and simple procedural accents.
6. Flat pseudo-3D: use simple vector faces, consistent outlines and restrained shading to suggest volume without a true 3D renderer.

## Performance constraints

- Do not use WebGL or Three.js by default.
- Limit large shadows and blur filters; use simple gradients and shapes.
- Avoid high particle counts and per-frame geometry creation.
- Reuse SVG paths and cache measurements.
- Keep the scene at the requested dimensions, not oversized.
- Provide a flat SVG fallback for any effect that depends on advanced CSS 3D support.

## Motion and camera

Use the Browser Motion Core timeline for camera-like drift, layer sequencing, part separation and assembly. For intentional camera work, use assets/camera-motion.js with absolute keyframes and keep HUD elements outside the transformed world. Camera movement should be subtle and must not change the underlying projection. Use one deterministic ?t=N clock.

Use a fixed seed for any procedural placement. Do not rebuild the object geometry randomly on every frame.

## Output

Deliver standalone HTML with inline SVG/CSS/JS and user-provided assets. For a product ad, prioritize silhouette, material contrast, lighting direction and camera framing over complex geometry.

## Reference

- references/isometric-recipes.md — projection math, SVG faces, grids, stacked layers, exploded views and lightweight camera-like movement.
- Browser Motion Core references/camera-rig-recipes.md — seek-safe camera keyframes and HUD separation.
