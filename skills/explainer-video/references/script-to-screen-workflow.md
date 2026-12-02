# Script-to-Screen Workflow — Browser Native

An end-to-end process for turning a short explanation into an editable standalone browser project.

## 1. Lock the message

Write one core sentence, define the audience, and identify what the viewer should understand or do after watching. Remove details that do not support that outcome.

## 2. Write and time the narration

- Write spoken language, not brochure copy.
- Split the narration into scene-sized beats.
- Keep each beat focused on one idea.
- Estimate duration as a planning aid, then replace estimates with actual WAV durations when the Colab audio manifest is available.

Create a simple timing object:

```js
const scenes = [
  { id: "scene-01", start: 0, end: 4.2, narration: "Every project starts with one idea." },
  { id: "scene-02", start: 4.2, end: 8.5, narration: "That idea becomes a clear plan." }
];
```

## 3. Storyboard before coding

For every scene, write:
- what the viewer sees first;
- the one change that happens;
- what remains visible after the change;
- on-screen text, if any;
- narration or sound cue;
- the frozen frame that should communicate the scene.

Prefer diagrams, visual metaphors, simple product simulations and clear typography. Avoid decorative movement that competes with the explanation.

## 4. Establish visual rules

Choose a compact palette, type scale, spacing system, shape language, shadow treatment and motion vocabulary. Use system fonts or local font assets. Do not fetch remote fonts by default.

## 5. Build one HTML project

Recommended structure:

```text
project/
  index.html
  assets/images/
  assets/audio/
  data/scenes.js
  data/audio-manifest.json
  output/
```

Keep CSS and JavaScript inline when the project is small. Use local companion files when the source becomes difficult to maintain. Avoid import maps, remote CDNs, package managers and build steps.

## 6. Animate with one clock

Use the Browser Motion Core timeline. The Web Animations API controls DOM/SVG keyframes; Canvas renderers calculate their output from the supplied timeline seconds. Never make a Canvas animation depend on previously drawn frames.

Add a query seek harness so `?t=0`, `?t=4.5` or another timestamp freezes the whole composition. Wait for local fonts and images before setting the ready flag.

## 7. Add narration and captions

If using the Colab TTS notebook:
1. Export one JSON segment per scene.
2. Generate WAV files interactively in Colab.
3. Read the measured segment durations from the returned audio manifest.
4. Align captions and scene holds to the actual audio.

Keep the narration, caption text and cue timing in one source data structure to avoid drift.

## 8. Export in the browser

Deliver the editable HTML project first. If a video is requested, use Canvas capture and MediaRecorder after a user click. Inspect `MediaRecorder.isTypeSupported()` and save using the returned MIME type. WebM is the safe fallback; MP4 must not be promised unless Chrome reports support.

## 9. Verify the real result

Capture the beginning, middle of each important beat, major transitions and final frame with the existing Chrome helper. Build a contact sheet and inspect the image outputs directly. Check readability, alignment, clipping, timing, safe areas and missing assets.

Do not build a new browser-based QA interface in this phase. Keep the existing image-based review loop.

## Completion checklist

- [ ] One clear message and audience.
- [ ] Narration and storyboard split into meaningful beats.
- [ ] One visual system across all scenes.
- [ ] One deterministic timeline with `?t=N`.
- [ ] Local assets only unless remote use is approved.
- [ ] Reduced-motion state is complete and readable.
- [ ] Start, middle, transitions and end inspected as images.
- [ ] Output format accurately reported.