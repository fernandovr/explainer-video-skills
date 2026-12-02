---
name: brand-motion
description: Use when the user requests logo animation, animated branding, brand identity in motion, video openers, end cards, logo reveals, title cards, branded transitions, or reusable motion identity systems.
version: 0.1.0
---

# Brand Motion

Design a reusable motion identity using only HTML, CSS, SVG and plain JavaScript. Work from the supplied logo, brand colors and typography. Do not invent a new brand mark unless requested.

## Brand system

Define:
- primary and supporting colors;
- type scale and system-font fallback;
- clear-space and minimum-size rules for the supplied logo;
- shape language, stroke weight, corner treatment;
- one motion vocabulary for entrances, exits, emphasis and transitions.

## Animation patterns

- SVG path reveal for line-based marks.
- Mask or clip-path reveal for filled symbols.
- Shape assembly from simple SVG primitives.
- Wordmark tracking/opacity reveal.
- Controlled color transition between approved brand colors.
- End card with a stable logo, readable message and sufficient hold time.

## Technical rules

- Preserve the source logo proportions and geometry.
- Use SVG viewBox coordinates so the mark scales without raster blur.
- Use `Element.animate()` and the shared Browser Motion Core timeline.
- Avoid font or image network requests. Use supplied font files or system font stacks.
- Keep all animation frames reproducible through `?t=N`.
- Provide a static reduced-motion variant.

## Deliverables

Return the editable standalone HTML/SVG source and any local assets. If a video is requested, record with browser-native APIs only when the browser supports the requested container; otherwise explain the WebM/MP4 limitation.
