---
name: character-animation
description: Use when the user asks for lightweight 2D character animation, animated mascots, simple puppet motion, facial expressions, idle loops, character walk cycles, or illustrated character explainers.
version: 0.1.0
---

# Character Animation

Create lightweight 2D character motion from user-provided artwork or new SVG shapes. The default output is a layered SVG/HTML character rig, not a video-model or desktop-animation project.

## Rig preparation

- Separate the character into logical SVG groups: torso, head, eyes, mouth, arms, forearms, hands, legs and feet.
- Set each group's transform origin at its actual joint.
- Preserve the character's identity, proportions, palette and distinctive details.
- Avoid redrawing supplied artwork unless requested. If the image is raster, use it as a static reference or layer.

## Motion set

- Idle: restrained breathing and occasional blink.
- Talk: mouth shapes synchronized to supplied audio cues or approximate speech beats.
- Gesture: shoulder/elbow rotation with overlapping hand motion.
- Walk: simple alternating leg/arm cycles with stable torso rhythm.
- Reaction: head tilt, eye direction and a small body response.

## Technical rules

- Use SVG groups and CSS transforms; use plain JavaScript for sequencing and state.
- Use the shared Browser Motion Core timeline. Do not use skeletal animation frameworks or external packages.
- Avoid per-frame image filters and complex particle effects.
- Use supplied narration timing where available; never claim accurate lip sync from text alone.
- Provide a static reduced-motion pose.

## Output

Deliver the editable SVG/HTML source with separate groups and named animation beats. Capture key poses at exact `?t=N` timestamps.
