# Procedural Motion Recipes — Native Browser

These recipes use the optional helpers in assets/motion-primitives.js. Inline the helper into a standalone deliverable; do not load it from a CDN or add a package.

## Text splitting and stagger

Use MotionPrimitives.splitText(element, { by: "char" }) or { by: "word" } for plain-text elements. The helper preserves an accessible aria-label and hides the visual spans from assistive technology. It deliberately rejects nested markup so emphasis, links and other semantics are not destroyed.

Use MotionPrimitives.staggerDelays(count, stepSeconds, { from, seed }) to create stable offsets. Supported origins are start, end, center, edges and random. Random order is seeded and repeatable.

    var spans = MotionPrimitives.splitText(document.querySelector(".headline"), { by: "char" });
    var delays = MotionPrimitives.staggerDelays(spans.length, 0.035, { from: "center" });

    spans.forEach(function (span, index) {
      timeline.animate(span,
        [
          { opacity: 0, transform: "translateY(0.7em) rotate(4deg)" },
          { opacity: 1, transform: "translateY(0) rotate(0deg)" }
        ],
        { at: 0.5 + delays[index], duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
    });

Add CSS such as .motion-unit { display: inline-block; } and .motion-space { white-space: pre; }. Keep punctuation attached to its word unless punctuation itself is the visual subject.

## Draw-on SVG

Call prepareDrawPath once after SVG layout, then animate strokeDashoffset from the returned length to zero. For a custom renderer, cache the measured length and call setDrawProgress(path, progress, measuredLength) so the path is not remeasured on every frame. Never increment a dash offset frame by frame.

## Procedural sketch

roughPolylinePath(points, { amplitude, subdivisions, seed, closed }) makes a fixed irregular SVG polyline. Generate the path once, before the timeline starts. Do not regenerate jitter on every frame; that causes flicker and breaks exact seeking. Use two subtly offset strokes sparingly for a marker or pencil texture.

The generator is suitable for straight edges and simple polylines. For complex lettering, use authored paths or a dedicated handwriting source instead of randomizing every contour.

## Shape morphing

morphPathData(fromPath, toPath, progress, { samples, closed, fromLength, toLength }) samples two existing SVG paths by normalized path length and interpolates equal point counts. Measure each path once and pass both cached lengths on every render call. The two paths should have compatible silhouettes, matching open/closed state, winding direction and starting region. This is not a topology solver: unrelated outlines may twist or self-intersect.

Cache both path lengths and use the helper only when the morph has explanatory value. A cut, mask reveal or crossfade is often clearer and cheaper.

## Generative patterns

Use a fixed seed and create a small set of SVG/CSS primitives before playback. Derive position, scale, rotation and opacity from the master timeline. Limit repeated elements, prefer CSS gradients or a few SVG groups, and avoid thousands of DOM nodes.

## Frozen-frame validation

Capture the same timestamp twice. The text order, rough path, morph geometry and pattern placement must match exactly. Also inspect punctuation, ligatures, whitespace and the last morph frame.
