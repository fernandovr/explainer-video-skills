# Draw-On Recipes — Native SVG

Runnable mechanics for stroke-by-stroke illustration, hand tracking, handwriting, fills and erase transitions. No animation library is required.

## 1. Normalize a drawable path

    function preparePath(path) {
      const length = path.getTotalLength();
      path.style.fill = "none";
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      return length;
    }

## 2. Draw a single path with the master timeline

    const path = document.querySelector("#stroke");
    const length = preparePath(path);

    timeline.animate(path,
      [
        { strokeDashoffset: length },
        { strokeDashoffset: 0 }
      ],
      { at: 0.4, duration: 1200, easing: "linear" }
    );

## 3. Use the standard marker-hand asset

Copy assets/marker-hand.svg and assets/marker-hand.js from this skill into the standalone video project. The asset is 400x470 units; its nib is exactly at (12, 10).

Add the hand as a group in the same SVG coordinate system as the drawing:

    <g id="marker-hand" visibility="hidden" pointer-events="none">
      <image href="./assets/marker-hand.svg"
             x="0" y="0" width="400" height="470"
             aria-label="Standard hand holding a marker" />
    </g>

The group transform is calculated around the nib anchor, not the upper-left corner of the image:

    const handGroup = document.querySelector("#marker-hand");
    const pathLength = path.getTotalLength();

    timeline.addRenderer((seconds) => {
      const progress = Math.max(0, Math.min(1, (seconds - 0.4) / 1.2));
      WhiteboardMarkerHand.position(handGroup, path, progress, {
        pathLength,
        scale: 0.78
      });
      WhiteboardMarkerHand.setVisible(handGroup, progress > 0 && progress < 1);
    });

The path, hand group and image must use the same SVG coordinate system. For a reversed stroke, pass direction: -1. Use a smaller scale only when the hand obstructs too much of the drawing; do not distort width and height independently.

## 4. Multiple strokes in order

Give each stroke a start time and duration. Draw the paths in document order. Add a short gap for each natural pen lift. Use one path per continuous pen movement. Hide the hand in the gap, then position it at the next stroke's beginning before revealing it.

## 5. Handwriting

Prefer true centerline glyph paths in reading order. For a quick title, reveal live text with an SVG clip path and move the same standard marker hand along the reveal edge. The hand animation is not proof that the font itself contains real pen strokes.

## 6. Fill after outline

Reveal the outline first, then animate the fill opacity. For larger illustrations, use a clip path rather than a filter. Keep the fill behind the outline.

## 7. Erase / wipe

Use a moving white rectangle or clip-path to clear a group between sections. Pick one direction and keep it consistent across the whole piece. The wipe must not erase elements that the next beat still needs.

## 8. Reverse draw

Animate dash-offset from zero back to the full path length. Calculate the hand position using the matching reversed progress and pass direction: -1 so the marker orientation follows the actual travel direction.

## Deterministic review

Use the Browser Motion Core timeline and ?t=N. Inspect the nib at the leading edge of a mid-stroke screenshot, then verify that the complete path has no gaps at the end. The hand asset itself must look identical in every whiteboard production unless the user asks for a different one.
