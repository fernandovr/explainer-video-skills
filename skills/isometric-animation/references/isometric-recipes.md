# Isometric Recipes — SVG and CSS

These recipes use SVG polygons, CSS transforms and plain JavaScript. They do not require 3D software, WebGL or an animation library.

## 1. Projection math

For a true isometric projection with world coordinates `(x, y, z)` and scale `s`:

```js
function projectIso(x, y, z, s = 1) {
  return {
    x: (x - y) * Math.cos(Math.PI / 6) * s,
    y: (x + y) * Math.sin(Math.PI / 6) * s - z * s
  };
}
```

Use the same scale on all three axes. Keep vertical edges vertical and ground axes at opposite 30-degree angles.

## 2. Extruded block faces

Create the top, left and right faces as separate polygons. Derive all vertices from one origin and the same width/depth/height values. Use a consistent light direction: top face brightest, the side facing away from the light darkest.

```js
function blockFaces(x, y, w, d, h) {
  const top = `${x},${y-h} ${x+w},${y-h} ${x+w+d},${y-h-d} ${x+d},${y-h-d}`;
  const left = `${x},${y-h} ${x+d},${y-h-d} ${x+d},${y-d} ${x},${y}`;
  const right = `${x},${y-h} ${x+w},${y-h} ${x+w},${y} ${x},${y}`;
  return { top, left, right };
}
```

## 3. Stacked layers

Store each layer as `{id, z, color, label}`. Build SVG groups from bottom to top. Use one timeline to animate opacity and a small depth offset. The final state must return each layer to its exact seated coordinate; avoid cumulative transforms.

## 4. Exploded view

Calculate each piece's exploded position from a fixed origin and normalized direction vector. Animate from seated to exploded position, then reverse the same values to reassemble. Use one data array for both directions.

## 5. Isometric grid

Draw two families of parallel SVG paths. Keep line opacity low and spacing constant. Reveal the grid with stroke-dashoffset only when it supports the story.

## 6. Camera-like drift

For simple scenes, move one parent group by a few pixels or apply small CSS `rotateX`/`rotateY` values. Do not animate the projection axes or introduce perspective shrink. Keep a stable origin so repeated captures are deterministic.

## 7. Reduced-motion state

Show the fully assembled composition with all labels visible and no drift. Avoid hiding information when motion is disabled.

## Inspection

Use `?t=N` to inspect the initial state, partial build, fully exploded state and final assembly. Capture images with the existing Chrome helper.