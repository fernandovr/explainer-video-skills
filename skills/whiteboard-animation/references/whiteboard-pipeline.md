# Whiteboard Pipeline

From raw idea to a finished scribe: converting artwork to drawable paths, authoring draw order, preparing handwriting and calibrating the marker hand.

## 1. Convert art to drawable SVG

- Draw with open strokes; one visible continuous line should be one SVG path.
- Raster auto-tracing often produces filled compound shapes, not centerline strokes. Redraw or extract centerlines when true draw-on is required.
- For filled shapes, draw the outline first and reveal the fill afterward.
- Split paths only where a real pen would lift.
- Measure path lengths after the SVG is laid out.

## 2. Author draw order

- Draw top-to-bottom and left-to-right within each illustration.
- Structure before detail: outer contour, internal lines, then shading.
- Group beats by narration scene.
- Put handwriting glyphs in reading order.

## 3. Handwriting and fonts

- Prefer local system handwriting fonts or supplied font files.
- For real handwriting motion, use per-glyph SVG stroke paths.
- For fast title treatment, reveal live text with an SVG clip path.
- Wait for local fonts to load before measuring text or capturing a frame.

## 4. Marker hand asset

- Use one PNG/SVG hand holding a marker for the full piece.
- Keep the nib at a known point in the asset coordinate system.
- Calibrate the nib on a test path using screenshots at several timestamps.
- Mirror only if necessary; recalibrate the nib after mirroring.
- Keep the hand above the artwork and hide it during holds.

## 5. Pace to narration

- A drawing beat should match the line it illustrates.
- Finish a named label near the moment the narrator says it.
- Hold briefly after each important drawing.
- Do not let the hand slide across blank board between strokes.
- Use actual audio duration from the narration manifest where available.

## 6. Reduced motion and finish

Reduced-motion mode shows the completed board with all strokes drawn and the hand hidden. Verify start, mid-stroke, end and transitions with the Chrome screenshot helper.