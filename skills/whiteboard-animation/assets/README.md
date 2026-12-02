# Standard Marker Hand Asset

This folder contains the canonical reusable hand illustration for all videos created with the Whiteboard Animation skill.

## Files

- marker-hand.svg — editable vector artwork with transparent background.
- marker-hand.js — small controller that attaches the nib to any SVG drawing path and rotates the hand to follow its tangent.

## Coordinate contract

| Property | Value |
|---|---:|
| SVG viewBox | 0 0 400 470 |
| Render size | 400 × 470 user units |
| Marker nib anchor | (12, 10) |
| Nib-to-body axis | approximately 50.5° |
| Background | Transparent |

The illustration is a consistent stylized editorial hand with a blue marker and blue sleeve. Keep the asset unchanged between videos for a consistent visual identity.

## Usage

Copy both files to a standalone video's assets folder. Add the SVG as an image inside a group that shares the same SVG coordinate system as the path being drawn:

    <g id="marker-hand" visibility="hidden" pointer-events="none">
      <image href="./assets/marker-hand.svg" x="0" y="0"
             width="400" height="470" />
    </g>

Load marker-hand.js before the scene controller, or inline its contents into the standalone HTML. Use WhiteboardMarkerHand.position(group, path, progress, options) on the same master timeline that reveals the path.

Do not stretch the image non-uniformly. Use the scale option to size it. Hide the hand during pen lifts and holds.

## Visual demo

Open examples/marker-hand-demo.html in Chrome to see the standard hand follow a curved stroke. Add ?t=2.5 to freeze a specific point, or use the skill's seek-shot helper for a set of repeatable frames.
