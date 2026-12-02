# Camera Rig Recipes — Deterministic Browser Motion

Use assets/camera-motion.js for a small time-sampled camera rig. Camera motion is optional; the scene should remain understandable without it.

## Keyframe model

A camera keyframe contains:

- at: absolute time in seconds
- x / y: world-space focal point
- zoom: scale, default 1
- rotation: degrees, default 0
- ease: linear, smooth, ease-in, ease-out or ease-in-out for the segment leaving this keyframe

    var cameraKeys = [
      { at: 0, x: 400, y: 240, zoom: 1, rotation: 0, ease: "smooth" },
      { at: 2.2, x: 610, y: 260, zoom: 1.18, rotation: 0, ease: "ease-in-out" },
      { at: 4.4, x: 760, y: 350, zoom: 1.06, rotation: 0 }
    ];

    timeline.addRenderer(function (seconds) {
      var pose = CameraMotion.sampleCamera(cameraKeys, seconds);
      document.querySelector(".world").style.transform = CameraMotion.cameraTransform(pose);
    });

Set transform-origin to the chosen camera viewport anchor and give the world layer a stable coordinate system. The returned transform translates the world opposite the focal-point position, then applies rotation and zoom. Verify the sign and origin using a simple calibration grid before animating detailed art.

## Camera and HUD separation

- Put scene geometry and labels that belong to the world inside the camera container.
- Keep subtitles, captions, logo bugs, progress indicators and fixed UI in a separate HUD layer outside it.
- Never scale the HUD with the world camera.
- A target highlight should remain attached to the world object; a caption should remain screen-fixed unless the design explicitly calls for both to move.

## Parallax

Use at most two or three depth layers. Derive each layer's translation from the same camera delta multiplied by a fixed factor. Keep background movement weaker than foreground movement. Do not give every object its own unrelated camera animation.

## Attention and performance

- Use one primary camera move per scene unless a deliberate change of viewpoint is needed.
- Push toward a subject only when the viewer needs to inspect it.
- Keep rotations near zero for diagrams and isometric scenes.
- Avoid camera movement during dense reading.
- Clamp zoom and preserve a margin around the important subject.
- The camera pose must be a pure function of seconds; never accumulate transforms from the previous frame.

## Review

Capture the start, midpoint and end of every camera move. Check that the focal subject remains in frame, the HUD stays fixed, and two renders of the same timestamp are identical.
