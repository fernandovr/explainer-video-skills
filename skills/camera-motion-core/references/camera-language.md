# Camera Language for Browser Scenes

## Match camera movement to the explanation

| Move | Use when | Avoid when |
|---|---|---|
| Push-in | A small detail needs attention | The viewer is reading several labels |
| Pull-back | A system or relationship needs context | The scene is already visually sparse |
| Lateral pan | Following a route or process | The content is a fixed comparison |
| Tilt | Revealing vertical layers or height | It makes an isometric grid feel distorted |
| Parallax drift | Separating foreground, subject and background | It adds motion without a story purpose |
| Static frame | Precise reading or data comparison | A spatial reveal is essential |

## Focal hierarchy

Choose one focal point per camera move. Keep the subject near the intended viewing anchor and move the world around it. Use a highlight or label to explain what the viewer should notice; do not rely on camera movement alone.

## World and HUD

The world container carries objects, diagrams, route lines and labels attached to geometry. The HUD carries screen-fixed titles, subtitles, branding and progress indicators. Keep the two layers separate in the DOM so zoom and parallax cannot accidentally resize the interface.

## Attention budget

Use one meaningful camera move per scene as the default. A scene may be static. After a move, hold long enough for the viewer to understand the new composition. Keep movement slow enough to avoid motion discomfort and preserve legibility at the output size.

## Deterministic review

For each move capture the initial, midpoint and final camera pose. Inspect focal tracking, cropping, fixed HUD placement, rotation direction and repeated-frame consistency.
