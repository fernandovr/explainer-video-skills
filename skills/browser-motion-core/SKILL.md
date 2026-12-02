---
name: browser-motion-core
description: Use whenever creating or coordinating browser-native visual work: HTML animation, motion graphics, explainers, typography, UI demos, SVG drawing, Canvas scenes, deterministic timelines, browser rendering, sound cues, camera movement or media export. Establishes the shared no-framework production contract.
version: 0.4.0
---

# Browser Motion Core

The shared foundation for every visual-production skill in this repository. Create deliverables with browser-native technologies only: HTML, CSS, SVG, Canvas 2D and plain JavaScript.

## Hard constraints

- No GSAP, Remotion, Manim, Rive, Lottie runtime, Framer Motion, D3, anime.js, mo.js, React, Vue, build tools, npm packages or bundlers.
- Do not ask the user to install software or runtimes on Windows.
- Do not use Blender, Unity, Unreal, After Effects or desktop creative applications.
- Do not require a GPU. Prefer DOM, SVG and Canvas 2D; avoid WebGL.
- No CDN or remote asset by default. Use inline code, local files and system fonts. Ask before introducing any remote dependency.
- Keep each deliverable directly openable in Google Chrome as a standalone HTML project.
- Use one deterministic master timeline and expose a ?t=N query parameter for exact frame seeking.
- Honour prefers-reduced-motion.
- Keep rendering lightweight for an 8 GB RAM, integrated-graphics or CPU-only computer.

## Technology selection

1. HTML/CSS for layout, typography, transitions and interface mockups.
2. SVG for scalable shapes, paths, diagrams, maps, characters and stroke animation.
3. Canvas 2D for particles, custom drawing, image composition and effects that are awkward in SVG.
4. Plain JavaScript and the Web Animations API for time control, sequencing and state.
5. CSS 3D transforms and SVG projection for lightweight depth. Never assume a WebGL renderer is available.
6. Web Audio for a small number of optional procedural sound effects. Keep audio separate from still-frame rendering.

Choose the simplest technology that meets the brief. Do not introduce Three.js merely because the word "3D" appears in a request; first evaluate whether CSS transforms, SVG geometry or Canvas can achieve the intended look.

## Production workflow

1. Resolve the output format, aspect ratio, dimensions, frame rate, duration and target platform.
2. Use Production Director gates to lock the concept, intensity arc, storyboard, copy and visual direction.
3. Establish a compact visual system: palette, typography, grid, spacing, shape language, depth and motion vocabulary.
4. Select a small number of motion templates only when they solve a communication need; vary them to avoid repetitive outputs.
5. Build the composition in semantic scenes. Keep text, graphics, audio timing and scene timing in explicit data structures.
6. Add the shared timeline and exact seek harness.
7. Open or capture start, middle, critical transition and end moments with the existing Chrome helper. Keep using image outputs for visual review; do not create a browser-based QA interface in this phase.
8. Inspect the resulting images and revise actual visual problems.
9. Export with browser-native recording when a video file is requested. Detect the browser's supported MIME type; do not promise MP4 when only WebM is available.

## Shared timeline contract

Read references/timeline-and-seek.md and use the packaged assets/motion-timeline.js as the reference implementation. For standalone projects, inline the required helper code into the output HTML rather than relying on a build system or relative ES-module imports.

The timeline must expose:
- animate(element, keyframes, options) for DOM/SVG keyframe animation.
- addRenderer(callback) for Canvas or custom SVG state driven by seconds.
- seek(seconds), play(), pause() and finish().
- ?t=N deterministic seeking.
- window.__ready = true after all assets and fonts needed for the captured frame are ready.

## Optional shared primitives

Read references/procedural-motion-recipes.md and use only the functions needed for a deliverable:

- assets/motion-primitives.js: accessible plain-text splitting, deterministic stagger order, SVG draw progress, seeded rough polylines and compatible SVG path morphing.
- assets/camera-motion.js: pure time-sampled camera keyframes and parallax offsets.
- assets/motion-audio.js: optional Web Audio cue scheduling and cancellation.

These helpers are dependency-free references. Inline only the needed functions in standalone projects. Do not load the complete repository or a remote script at runtime. Use fixed seeds for all procedural geometry.

Text splitting accepts plain-text elements only; it intentionally rejects nested markup. True handwriting requires centerline stroke data and pen order; ordinary font outlines are only outline reveals. SVG morphing requires compatible paths and is not a topology solver.

## Media export

For a complete HTML/CSS/SVG page, use browser tab capture: the user clicks a visible Record control, selects the current Chrome tab in the getDisplayMedia() picker, and explicitly starts recording. This captures DOM, CSS, SVG, Canvas and overlays together. Never attempt hidden or automatic screen capture.

Request tab audio when narration or effects play in the page. If audio is supplied as an AudioBuffer, route it to a MediaStreamAudioDestinationNode and combine that audio track with the captured tab video track. Stop all tracks and close the AudioContext when finished.

For a Canvas-only composition, canvas.captureStream(fps) is an efficient alternative. Do not use it to claim that it records an HTML page; it captures only the Canvas.

Test candidate MIME types with MediaRecorder.isTypeSupported() and save using the actual recorder MIME type's extension. video/webm is the normal fallback; MP4 support varies by browser and codec. If capture is unavailable or the user denies permission, deliver the editable HTML project instead.

Do not use local FFmpeg or install an encoder. When a user specifically requires MP4 and the browser cannot record it, offer the on-demand Colab conversion notebook described by the audio/export workflow. Colab processing is interactive notebook work, not a persistent API server.

## Performance budget

- Prefer CSS transforms and opacity for routine motion.
- Avoid huge blur filters, giant shadows, unbounded particle counts and per-frame geometry creation.
- Use requestAnimationFrame only for custom Canvas/SVG renderers; stop it when paused or finished.
- Cache measured SVG path lengths and image assets.
- Render at the requested output dimensions; do not create oversized off-screen canvases.
- Keep one scene active at a time where practical.
- Avoid unnecessary copies of large image/audio arrays.
- Keep the camera rig to a few layers and avoid moving the camera during dense reading.

## Deliverable structure

Use a simple project layout:

    project/
      index.html
      assets/
        images/
        audio/
      data/
        scenes.json
        audio-manifest.json
      output/

Do not add a package manifest, node_modules, build output or a dependency installation step.

## Related skills

The specialist skills follow this contract: explainer-video, diagram-animation, isometric-animation, whiteboard-animation, wrapped-video, kinetic-typography, product-ui-animation, brand-motion, lightweight-3d-motion, map-animation, character-animation, motion-sound-design, motion-template-library, production-director, camera-motion-core, creative-variety and advanced-whiteboard-handwriting.
