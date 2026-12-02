---
name: map-animation
description: Use when the user asks for animated maps, route visualizations, geographic explainers, location transitions, map callouts, timeline maps, or editorial geography graphics.
version: 0.1.0
---

# Map Animation

Build clear, stylized geographic animations with inline SVG and plain JavaScript. Do not require map SDKs, mapping subscriptions, remote tiles or external APIs.

## Data and assets

- Use GeoJSON or SVG paths supplied by the user or already present in the project.
- If no geographic geometry is supplied, ask whether a schematic map is acceptable or create a clearly illustrative map; never fabricate precise borders or routes.
- Keep source coordinates, labels and route data in a separate JSON object.
- Use local assets. Do not download map tiles or query an external geocoding service without explicit approval.

## Visual grammar

- Establish a stable base map and a single accent color for the active route.
- Reveal route paths with SVG stroke-dash animation.
- Animate a marker along a path using SVG `getPointAtLength()`.
- Use callouts sparingly; keep labels attached to their geographic features.
- Use camera-like zooms only between meaningful regions and maintain orientation.
- Include scale or north indicators only when they are geographically valid.

## Performance and seeking

Use SVG for map geometry and the Browser Motion Core timeline for route reveals, marker positions and callouts. Calculate marker position from timeline seconds, not accumulated movement. Keep labels and paths in the SVG viewBox.

Support `?t=N` so the route can be reviewed at exact moments. Provide a static map for reduced-motion preferences.

## Output

Deliver a standalone HTML project and the source GeoJSON/SVG used. Avoid real-time map services in the default workflow.
