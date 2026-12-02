# Visual Production Skills — Browser Edition

> A lightweight, browser-first collection of Agent Skills adapted from the original open-source explainer-video skills by iart.ai. This fork focuses on standalone HTML, CSS, SVG, Canvas 2D and plain JavaScript for low-powered Windows computers.

![Explainer Video Skills showcase](./showcase.gif)

## Production philosophy

- The user's Windows computer needs only Google Chrome and PowerShell for the included helper scripts.
- No video editor, 3D desktop software, GPU, Node.js runtime, npm package, build tool or local media encoder is required for visual production.
- Animation is built with HTML, CSS, SVG, Canvas 2D and native browser APIs.
- Browser-native recording is preferred; format support is detected at runtime.
- Optional heavy processing runs in a manually started Google Colab notebook and is stopped when the user is finished.
- Colab notebooks are interactive compute jobs, not HTTP APIs. This repository does not start tunnels, background servers or remote proxies.
- Every visual effect must support deterministic time seeking. Procedural randomness is seeded and stable.

## Included skills

| Skill | Purpose |
|---|---|
| [browser-motion-core](./skills/browser-motion-core) | Shared browser-native timeline, deterministic seeking, procedural primitives, camera and audio cue helpers. |
| [explainer-video](./skills/explainer-video) | Narrated explainers, product explanations and how-it-works videos. |
| [diagram-animation](./skills/diagram-animation) | Animated diagrams, architecture maps, processes and charts. |
| [isometric-animation](./skills/isometric-animation) | Lightweight isometric and 2.5D SVG/CSS scenes. |
| [whiteboard-animation](./skills/whiteboard-animation) | SVG draw-on illustrations with a canonical reusable hand-and-marker SVG and nib-tracking controller. |
| [wrapped-video](./skills/wrapped-video) | Data-driven personalized recaps using one browser template. |
| [kinetic-typography](./skills/kinetic-typography) | Cinematic and rhythm-based animated typography. |
| [product-ui-animation](./skills/product-ui-animation) | App, website and dashboard walkthrough animations. |
| [brand-motion](./skills/brand-motion) | Logo reveals, branded transitions and identity motion. |
| [lightweight-3d-motion](./skills/lightweight-3d-motion) | Pseudo-3D product scenes using CSS transforms and SVG. |
| [map-animation](./skills/map-animation) | SVG geographic explainers, routes and location callouts. |
| [character-animation](./skills/character-animation) | Lightweight 2D character rigs and illustrated motion. |
| [colab-audio-narration](./skills/colab-audio-narration) | Interactive Kokoro TTS jobs in the user's Colab runtime. |
| [motion-sound-design](./skills/motion-sound-design) | Purposeful procedural sound effects with native Web Audio. |
| [motion-template-library](./skills/motion-template-library) | Reusable scene patterns and a curated motion template catalog. |
| [production-director](./skills/production-director) | Concept gates, intensity arc, storyboard, pilot and quality review. |
| [camera-motion-core](./skills/camera-motion-core) | Seek-safe camera movement, focal points, parallax and HUD separation. |
| [creative-variety](./skills/creative-variety) | Creative variation and repetition audits for videos and series. |
| [advanced-whiteboard-handwriting](./skills/advanced-whiteboard-handwriting) | True stroke-order handwriting and honest outline-reveal fallbacks. |

## Standard whiteboard marker hand

Whiteboard Animation now includes a reusable transparent SVG illustration in [skills/whiteboard-animation/assets/marker-hand.svg](./skills/whiteboard-animation/assets/marker-hand.svg), plus a small controller that keeps its nib aligned to a drawing path. New whiteboard videos use the same standard asset by default, rather than recreating a different hand for every production.

The vector canvas is 400x470 units and the nib anchor is fixed at (12, 10). See the skill's assets/README.md and examples/marker-hand-demo.html for integration and preview.

## Browser Motion Core assets

The shared core includes small dependency-free helpers:

- motion-timeline.js — master timeline and deterministic seek.
- motion-primitives.js — text splitting, stagger order, SVG draw progress, seeded rough paths and compatible path morphs.
- camera-motion.js — keyframed camera sampling and parallax offsets.
- motion-audio.js — restrained procedural cues through Web Audio.

These are reference helpers, not a new runtime or package. Inline only the required code into each standalone HTML deliverable.

## Install in Google Antigravity

Install all skills globally with the Vercel Skills CLI if npx is already available on your computer:

    npx skills add fernandovr/explainer-video-skills --skill "*" --agent antigravity --global

Project installation:

    npx skills add fernandovr/explainer-video-skills --skill "*" --agent antigravity

Manual installation is also possible: copy the skill folders you need into the Antigravity skill directory. Global skills use %USERPROFILE%\.gemini\config\skills\<skill-name>\; project skills use <project-root>\.agents\skills\<skill-name>\.

The Vercel CLI is an installation convenience only. The visual projects themselves do not require Node.js, npm or packages.

## Local helpers

| Helper | Function |
|---|---|
| seek-shot.ps1 | Captures a local HTML page at exact ?t=N timestamps using installed Chrome. |
| contact-sheet.ps1 | Combines image frames into one PNG using .NET. |
| detect-environment.ps1 | Reports Chrome and PowerShell availability. |
| sync-skill-helpers.ps1 | Copies helpers into every skill folder that contains a SKILL.md file. |

Run the local diagnostic:

    .\scripts\detect-environment.ps1

Synchronize packaged helpers after adding or renaming skills:

    .\scripts\sync-skill-helpers.ps1

## Optional Colab notebooks

### AI narration

Open [notebooks/kokoro-audio-narration.ipynb](./notebooks/kokoro-audio-narration.ipynb) in Google Colab. The skill prepares audio-job.json; the user uploads it to the notebook, runs the generation cell and downloads WAV segments plus an audio manifest.

### WebM to MP4 conversion

Open [notebooks/webm-to-mp4-colab.ipynb](./notebooks/webm-to-mp4-colab.ipynb) when Chrome exports WebM but MP4 is required. FFmpeg is installed only in that temporary Colab runtime.

Colab managed runtimes restrict unrelated web services, file hosting and media-serving endpoints. These notebooks therefore do not expose a tunnel/API for external agents. Run jobs interactively through the notebook UI and shut the runtime down when finished. See [Google's Colab FAQ](https://research.google.com/colaboratory/faq.html?hl=pt-BR).

## Output formats

- PNG/JPEG/SVG for still visuals.
- WebM for browser-native video recording when supported.
- MP4 only when the browser reports support or after interactive Colab conversion.
- Keep the HTML/CSS/JS source with every important deliverable so it can be edited and rendered again.

## Security and dependencies

Read [SECURITY.md](./SECURITY.md). No external library is loaded by default. No software is installed on Windows by the skills. Colab packages and model weights are installed only in the user-started remote runtime.

## Upstream and license

- Original project: [iart-ai/explainer-video-skills](https://github.com/iart-ai/explainer-video-skills)
- Windows/browser adaptation: [fernandovr/explainer-video-skills](https://github.com/fernandovr/explainer-video-skills)
- Original MIT license preserved in [LICENSE](./LICENSE).
- New helper code and documentation in this fork are also published under MIT unless a file states otherwise.
