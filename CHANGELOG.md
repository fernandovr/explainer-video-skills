# Changelog

## 0.4.0 - Expanded browser-native motion system

- Added six focused skills: motion sound design, motion template library, production director, camera motion core, creative variety and advanced whiteboard handwriting.
- Added dependency-free text splitting, stagger, SVG draw-progress, seeded sketch-path and compatible path-morph helpers.
- Added a deterministic keyframed camera helper with separate HUD and parallax guidance.
- Added a Web Audio cue helper for user-initiated playback; still-frame seeking remains silent.
- Added a curated catalog of twelve reusable scene patterns with explicit variation controls.
- Added production direction gates, pilot-scene approval and quality checklists.
- Added a creative variety audit to reduce repetitive compositions and transitions.
- Clarified the distinction between true centerline stroke fonts and ordinary font-outline reveals.
- Packaged the Chrome screenshot and contact-sheet helpers in each new skill.
- Updated the helper synchronizer to discover skill folders automatically.
- Kept all production code browser-native; no new package, framework, runtime or local installation was introduced.

## 0.3.0 - Browser-first production and on-demand Colab

- Established Browser Motion Core with a dependency-free native timeline and deterministic seek contract.
- Removed GSAP, Remotion, Framer Motion, D3 and other animation framework references from active production skills and recipes.
- Reworked all five original skills around HTML, CSS, SVG, Canvas 2D and plain JavaScript.
- Added kinetic typography, product UI animation, brand motion, lightweight 3D, map and character animation skills.
- Added an interactive Kokoro-82M narration notebook for Google Colab with per-scene WAV output and measured audio manifest.
- Added a separate Colab WebM-to-MP4 conversion notebook for cases where browser MP4 recording is unavailable.
- Removed local ffprobe/FFmpeg dependency from helper scripts and deleted the MP4 probing helper.
- Kept Chrome screenshot and .NET contact-sheet helpers; packaged them inside each skill.
- Deferred the browser QA interface as requested; visual review continues through captured images and contact sheets.
- Documented Colab's interactive-compute boundary; no tunnel, persistent server or exposed API is included.
- Preserved the upstream MIT license and attribution.
