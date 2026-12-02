# Timeline, deterministic seeking and browser export

## Why one clock matters

A production must be inspectable at an exact time. Text, SVG paths, Canvas drawing, scene transitions and audio cues must all derive from the same seconds-based clock. Do not create unrelated timers for individual components.

The Web Animations API exposes `Animation.currentTime`, which can be set while an animation is paused. Use this to seek DOM and SVG effects deterministically. For Canvas, register a renderer that draws the requested time from scratch.

## Native timeline usage

Inline `assets/motion-timeline.js` into the HTML, then:

```js
const timeline = new BrowserMotionTimeline();

timeline.animate(document.querySelector(".headline"),
  [
    { transform: "translateY(70px)", opacity: 0 },
    { transform: "translateY(0)", opacity: 1 }
  ],
  { at: 0.4, duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }
);

timeline.addRenderer((seconds) => {
  drawCanvasScene(seconds);
});

timeline.startFromQuery();
```

`at` is expressed in seconds. `duration` is expressed in milliseconds, matching the Web Animations API. Custom renderers always receive seconds.

## Exact seek harness

The timeline helper reads `?t=N` and pauses at that time. A standard HTML page should finish font and image loading before calling `startFromQuery()`.

```js
await document.fonts.ready;
await Promise.all([...document.images].map(image => {
  if (image.complete) return Promise.resolve();
  return new Promise(resolve => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", resolve, { once: true });
  });
}));
timeline.startFromQuery();
window.__ready = true;
```

A page without `?t` plays normally. With `?t=0`, `?t=2.5` or another non-negative value, it freezes on that exact point. The end state is `timeline.finish()`.

## Canvas determinism

A Canvas renderer must be a pure function of time. Clear the canvas on every call, then compute all positions from the supplied `seconds`. Do not increment positions from the previous frame, call `Math.random()` inside the frame loop, or depend on a previous render.

Seed decorative randomness once, or use fixed arrays generated during setup. This makes repeated captures of the same timestamp consistent.

## SVG draw-on

For a path of length `L`, use `stroke-dasharray: L` and calculate `stroke-dashoffset: L * (1 - progress)`. Calculate hand position with `getPointAtLength(L * progress)`. Both must use the same progress value.

For CSS/SVG-only paths, animate `stroke-dashoffset` with the same timeline helper. For hand tracking, use a Canvas/custom renderer or keyframe the hand only when the path geometry is simple.

## Browser recording

For a complete DOM/CSS/SVG page, capture the current Chrome tab with `navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser' }, audio: true })`. This API requires a secure context and a user gesture; the browser picker must be shown and the user must select the current tab. Do not attempt hidden capture. The resulting stream records the rendered page, including HTML, CSS, SVG and Canvas.

When the user selects tab audio, the browser stream includes the page's playback audio. For a separately managed WAV/AudioBuffer, route the audio through a `MediaStreamAudioDestinationNode` and add that track to the captured video stream.

For a Canvas-only renderer, `canvas.captureStream(fps)` is also available. It captures only that Canvas and does not record other DOM/SVG elements.

Use `MediaRecorder.isTypeSupported()` before selecting a container/codec. Do not assume MP4 is supported. Prefer a supported WebM type and use the actual `recorder.mimeType` for the extension. Stop all tracks and close the `AudioContext` after export. If tab capture permission is denied or unsupported, provide the editable HTML project instead.

## Review samples

At minimum inspect:
- `t=0` for initial-state flashes and hidden elements.
- one early transition;
- one middle scene;
- one complex overlap or motion peak;
- the final frame.

Use the existing Chrome screenshot helper and inspect the generated images directly. Do not build a new screenshot gallery or QA interface in this phase.
