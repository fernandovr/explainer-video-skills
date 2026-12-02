# Browser-first production rules

These rules apply to every visual skill in this repository.

## Allowed local stack

- HTML5, CSS3 and plain JavaScript.
- Inline or local SVG.
- Canvas 2D.
- Native Web Animations API.
- Browser-native Web Audio, MediaRecorder and Canvas capture APIs.
- Google Chrome already installed by the user.
- Windows PowerShell and built-in .NET for screenshot/contact-sheet helpers.

## Not part of the local stack

- GSAP, Remotion, Manim, Rive, Lottie runtime, Framer Motion, D3, anime.js.
- React, Vue, npm packages, Vite, Webpack, bundlers or build pipelines.
- Blender, Unity, Unreal, After Effects or desktop editing software.
- WebGL or GPU-required rendering as the default.
- FFmpeg, ffprobe, Playwright, Puppeteer or downloaded Chromium.

## Lightweight design

Prefer DOM/SVG/CSS for most motion. Use Canvas only when needed. Avoid expensive blur, large shadows, giant canvases, uncontrolled particles and unnecessary frame loops. Pause the timeline when not rendering.

## Determinism

All timed movement must derive from one master timeline. Use `?t=N` to render an exact still. Canvas output must be a pure function of time, not of prior frame state.

## Export

Prefer browser-native output and detect available MIME types. WebM is the normal video fallback. Do not promise MP4 unless actually supported or converted in the user's interactive Colab notebook.