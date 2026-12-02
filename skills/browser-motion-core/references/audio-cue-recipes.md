# Audio Cue Recipes — Native Web Audio

Use sound effects to clarify visual events, not to fill every gap. The optional assets/motion-audio.js helper uses Web Audio oscillators, gain envelopes, filters and stereo panning. It loads no audio library and does not generate a music track.

## Motion-to-sound mapping

| Visual property | Sonic direction |
|---|---|
| Large object or strong impact | Lower pitch, slightly longer decay |
| Small UI confirmation | Short, quiet high-frequency click |
| Horizontal movement | Stereo pan follows screen position |
| Upward movement | Brighter or rising pitch contour |
| Downward movement | Lowering pitch contour |
| Fast transition | Shorter whoosh-like tonal sweep |
| Slow reveal | Softer attack and longer tail |

Treat this as a design vocabulary, not a rigid physical law. Use one coherent sound palette per video.

## Cue data

Keep cues in a simple array using absolute timeline seconds:

    var soundCues = [
      { at: 0.8, frequency: 520, endFrequency: 680, duration: 0.09, gain: 0.12, pan: -0.2 },
      { at: 2.4, frequency: 880, endFrequency: 620, duration: 0.16, gain: 0.16, pan: 0.35, brightness: 0.8 }
    ];

Create the AudioContext and call resume only from a clear user gesture. Create the MotionAudio engine after the context exists. Schedule cues when playback begins; suspend the AudioContext when the timeline pauses. When playback resumes from a seek position, cancel future scheduled nodes and schedule again from that position.

## Scrubbing contract

- A still-frame request using ?t=N must never play sound.
- Repeated screenshots and contact sheets must remain silent.
- A backward seek must not replay cues until playback starts again.
- Use a small number of meaningful cues. Silence is an intentional part of the mix.
- Do not schedule the complete sound track on page load or without user interaction.

## Recording and delivery

For browser recording, the user must explicitly start Chrome tab capture and choose tab audio. If the page produces a separate Web Audio stream, route it through a MediaStreamAudioDestinationNode and combine tracks only after the user starts recording. Detect recorder formats honestly.

Keep external samples optional and local. Check the license and attribution requirements for every sound asset. Never use non-commercial-only samples in a commercial deliverable.
