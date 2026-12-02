# Production rules

1. Define the deliverable, aspect ratio, resolution, FPS, duration and target platform before building.
2. Establish the visual system before scene production: palette, type scale, spacing, icon style, corner treatment, shadows and motion curves.
3. Prefer deterministic animation timelines: one master timeline for browser animation and frame-driven values for Remotion.
4. Keep source files editable and assets organized. Avoid hidden state, unexplained magic numbers and unnecessary dependencies.
5. Build representative frames before rendering a complete video or batch.
6. Inspect actual output files, not just source code or render logs.
7. Verify resolution, frame rate, codec and duration from encoded media when the required local tools are available.
8. Never claim a render, screenshot or validation passed unless it was actually run and inspected.
