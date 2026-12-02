# Draw-On Recipes — Native SVG

Runnable mechanics for stroke-by-stroke illustration, hand tracking, handwriting, fills and erase transitions. No animation library is required.

## 1. Normalize a drawable path

```js
function preparePath(path) {
  const length = path.getTotalLength();
  path.style.fill = 'none';
  path.style.strokeDasharray = String(length);
  path.style.strokeDashoffset = String(length);
  return length;
}
```

## 2. Draw a single path with the master timeline

```js
const path = document.querySelector('#stroke');
const length = preparePath(path);

timeline.animate(path,
  [
    { strokeDashoffset: length },
    { strokeDashoffset: 0 }
  ],
  { at: 0.4, duration: 1200, easing: 'linear' }
);
```

## 3. Hand follows the drawing tip

Keep the path and hand driven by one progress value. The nib offset is measured inside the hand SVG asset.

```js
const NIB = { x: 6, y: 4 };
const pathLength = path.getTotalLength();

timeline.addRenderer((seconds) => {
  const progress = Math.max(0, Math.min(1, (seconds - 0.4) / 1.2));
  const point = path.getPointAtLength(pathLength * progress);
  hand.setAttribute('transform',
    `translate(${point.x - NIB.x} ${point.y - NIB.y})`
  );
  hand.style.opacity = progress > 0 && progress < 1 ? '1' : '0';
});
```

Use the same time range and progress formula as the dash-offset animation. Hide or lift the hand between separate strokes.

## 4. Multiple strokes in order

Give each stroke a start time and duration. Draw the paths in document order. Add a short gap for each natural pen lift. Use one path per continuous pen movement.

## 5. Handwriting

Prefer existing SVG glyph paths in reading order. For a quick title, put the text inside an SVG clip path and reveal it with a rectangle. Move the marker hand along the reveal edge using the same timeline progress.

## 6. Fill after outline

Reveal the outline first, then animate the fill opacity. For larger illustrations, use a clip path rather than a filter. Keep the fill behind the outline.

## 7. Erase / wipe

Use a moving white rectangle or clip-path to clear a group between sections. Pick one direction and keep it consistent across the whole piece. The wipe must not erase elements that the next beat still needs.

## 8. Reverse draw

Animate dash-offset from zero back to the full path length. If the marker hand follows backward, calculate its point using `pathLength * (1 - progress)`.

## Deterministic review

Use the Browser Motion Core timeline and `?t=N`. Inspect the nib at the leading edge of a mid-stroke screenshot, then verify that the complete path has no gaps at the end.