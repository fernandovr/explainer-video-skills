---
name: explainer-video
description: Use when the user asks to create an explainer video, product explanation, how-it-works video, onboarding walkthrough, narrated visual story, or short educational video.
version: 0.3.0
---

# Explainer Video

Create a concise, narrated visual explanation as a standalone browser project. Default engine: HTML, CSS, SVG, Canvas 2D and plain JavaScript.

## Hard constraints

- No GSAP, Remotion, Manim, React, Vue, build tools, package installation or desktop video software.
- No GPU requirement. Prefer DOM, SVG and Canvas 2D.
- Use local assets and system fonts. No CDN dependencies unless approved.
- Keep the source editable and directly openable in Chrome.
- Use one deterministic timeline and a `?t=N` seek harness.
- Keep browser memory and CPU usage conservative.

## Narrative before visuals

An explainer is an argument, not a feature tour.

1. One core idea: write one sentence the viewer should remember.
2. Problem and stakes: establish why the viewer should care.
3. Mechanism: explain the process in a few visual steps.
4. Payoff: show the benefit or changed state.
5. Close: end with a concise summary or call to action.

Keep the default duration between 30 and 90 seconds unless the user requests another length. Write narration first, then time it. Use actual generated audio duration when available.

## Storyboard contract

Create a scene table before building:

| Field | Purpose |
|---|---|
| Scene ID | Stable ID such as `scene-01` |
| Start / end | Time in seconds |
| Narration | Exact words spoken |
| Visual | One primary visual idea |
| Motion | What enters, changes or moves |
| On-screen text | Short supporting copy |
| Audio cue | Voice/music/effect timing |

## Browser implementation

- Use HTML/CSS for layout, typography and panels.
- Use SVG for diagrams, paths and illustrations.
- Use Canvas 2D only for custom drawing or effects that are simpler than DOM/SVG.
- Use plain JavaScript and Browser Motion Core's native timeline.
- Keep scene definitions and cue timing in plain JSON/JavaScript data.
- Avoid unrelated timers for animation; use the master timeline.

Project layout:

```text
project/
  index.html
  assets/images/
  assets/audio/
  data/scenes.js
  data/audio-manifest.json
  output/
```

## Narration workflow

If Windows voices are not acceptable, use the optional `colab-audio-narration` skill.

1. Write final narration split by scene.
2. Produce `audio-job.json` with one segment per scene.
3. Have the user run the Kokoro notebook in Colab and download its ZIP.
4. Match WAV files by stable segment ID.
5. Read `audio-manifest.json` and use measured durations to adjust scene holds and transitions.

Do not start a Colab tunnel, HTTP server or background service. The notebook is interactive and the user starts/stops its runtime.

## Browser video export

Prefer delivering the editable HTML project. When a video file is requested:
- For the complete HTML/CSS/SVG composition, ask the user to click Record and select the current Chrome tab through `getDisplayMedia()`. This records the whole rendered page, not only a Canvas.
- Select tab audio in the browser picker for page-playback audio, or mix a separate narration track through Web Audio into a `MediaStreamAudioDestinationNode`.
- Combine the selected tab video track and any separately generated audio track into one `MediaStream`.
- Check formats with `MediaRecorder.isTypeSupported()`.
- Save using the actual `recorder.mimeType`.

Tab capture requires an explicit user gesture and permission. Never record a tab without the user choosing it in Chrome's picker. WebM is the normal browser fallback. Only promise MP4 when Chrome reports support for the exact MIME type. If MP4 is required but unsupported, use the interactive Colab conversion notebook; do not install FFmpeg locally.

## Deliver and verify

1. Open the HTML project in Chrome.
2. Capture `t=0`, scene midpoints, major transitions and the final frame with the packaged `seek-shot.ps1`.
3. Build a contact sheet with `contact-sheet.ps1`.
4. Inspect the images directly for clipped text, incorrect scene order, missing assets, layout shifts and weak hierarchy.
5. If audio exists, listen to each segment and verify duration against the audio manifest.
6. State clearly which output formats were actually created.

## References

- `references/script-to-screen-workflow.md` — browser-native planning, storyboard and production workflow.
- Browser Motion Core — shared deterministic timeline, seeking and browser-recording contract.