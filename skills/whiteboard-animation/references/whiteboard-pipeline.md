# Whiteboard Pipeline

From raw idea to a finished scribe: converting artwork to drawable SVG, authoring draw order, preparing handwriting and reusing the standard marker hand.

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

## 4. Standard marker hand

Use the canonical assets/marker-hand.svg and assets/marker-hand.js supplied in this skill for every whiteboard video that uses a hand.

- Do not redraw, regenerate or restyle the hand for each video.
- Copy the same SVG asset into each standalone video project.
- Keep its exact 400x470 canvas and nib anchor at (12, 10).
- Use WhiteboardMarkerHand.position() so the nib follows the drawing path and the hand rotates to its tangent.
- Keep the image proportions; adjust only its uniform scale.
- Keep the group above the artwork and hide it during pen lifts and holds.
- Capture a mid-stroke screenshot and check that the nib touches the leading edge of the visible line.

## 5. Pace to narration

- A drawing beat should match the line it illustrates.
- Finish a named label near the moment the narrator says it.
- Hold briefly after each important drawing.
- Do not let the hand slide across blank board between strokes.
- Use actual audio duration from the narration manifest where available.

## 6. Reduced motion and finish

Reduced-motion mode shows the completed board with all strokes drawn and the hand hidden. Verify start, mid-stroke, end and transitions with the Chrome screenshot helper.
