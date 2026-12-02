---
name: motion-sound-design
description: Use when adding purposeful sound effects to browser-native motion graphics, explainers, UI demonstrations, diagrams or transitions.
version: 0.1.0
---

# Motion Sound Design

Design a restrained sound layer that reinforces meaningful visual events. Use the native Web Audio API and the optional Browser Motion Core helper. Do not add sound libraries, external services or automatic music generation.

## Sound before effects

1. Identify the scene events that genuinely benefit from sound.
2. Select one compact sound palette for the entire video.
3. Assign each cue an absolute time in the master timeline.
4. Match pitch, duration, brightness and stereo position to the visual movement.
5. Leave pauses and quiet scenes silent.

Sound should clarify scale, direction, speed, impact or state change. It must not compete with narration.

## Native implementation

- Use AudioContext, OscillatorNode, GainNode, BiquadFilterNode and StereoPannerNode.
- Use Browser Motion Core assets/motion-audio.js for simple procedural cues.
- Keep cue definitions as data with absolute seconds, not timers scattered across scenes.
- Create or resume AudioContext only from a clear user gesture.
- Schedule audio only after playback starts; suspend it when the timeline pauses.
- Cancel and reschedule future cues after seeking.
- Keep the sound engine separate from the visual renderer.

## Timeline and deterministic seeking

A screenshot request, contact-sheet render or ?t=N seek is silent. Never play a sound because the page loaded or because a still frame was requested. A seek-safe still must not rely on audio playback state.

## Audio recording

The user explicitly starts Chrome tab capture and selects tab audio. If separately generated audio must be mixed, connect it to a MediaStreamAudioDestinationNode and combine its track only after the user starts recording. Detect supported recording formats and preserve the editable HTML project.

## Constraints

- No music library, paid API, AI audio API or remote service by default.
- Avoid non-commercial-only samples for commercial work.
- Do not use many tiny clicks to imitate activity.
- Keep peak gain conservative and provide a mute control.
- The effect layer remains optional; the visual must work without sound.

## Reference

- references/sound-direction.md — cue mapping, palette discipline and playback synchronization.
- Browser Motion Core references/audio-cue-recipes.md — native helper usage and seeking contract.
