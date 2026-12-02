---
name: camera-motion-core
description: Use when designing camera movement, focal-point animation, push-ins, pans, parallax or camera framing for browser-native scenes and motion graphics.
version: 0.1.0
---

# Camera Motion Core

Create camera movement as a separate, time-sampled layer. The camera should direct attention without changing the underlying geometry or making text difficult to read.

## Core model

- Represent the camera as x, y, zoom and rotation values.
- Store keyframes with absolute seconds.
- Sample the pose directly from the master timeline.
- Keep scene geometry in a world container.
- Keep fixed captions, subtitles, logos and interface elements in a separate HUD layer.
- Derive parallax from the same camera delta with a small number of depth factors.

## Technical rules

- Use Browser Motion Core assets/camera-motion.js.
- Never accumulate transforms from the previous frame.
- Do not create a second timeline for the camera.
- Keep zoom and rotation conservative.
- Avoid camera motion while the viewer reads dense labels.
- Preserve a safe margin around the focal object.
- Do not rotate diagrams or isometric worlds casually.
- Provide a fixed-camera alternative when movement adds no explanatory value.

## Camera grammar

Use a push-in to inspect detail, a lateral pan to follow a route, a short pull-back to reveal context, or a restrained parallax shift to suggest depth. Do not combine all of them in one scene by default.

## Reduced motion and seeking

The final composition must remain complete when motion is reduced. A request for ?t=N must return the exact camera pose and all world/HUD layers at that time without replaying previous frames.

## Reference

- references/camera-language.md — camera choices, focal hierarchy, layer separation and review.
