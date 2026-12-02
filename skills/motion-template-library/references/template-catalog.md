# Native Motion Template Catalog

These are starting patterns. Adapt the composition, metaphor, visual style and timing to the story rather than reusing an identical sequence.

| ID | Pattern | Communication use | Primary motion | Typical duration |
|---|---|---|---|---|
| title-impact | Headline impact | Establish the central promise | One phrase enters with a decisive scale/position change | 1.5–3 s |
| word-stagger | Word stagger | Add rhythm to a short statement | Words or letters reveal from a chosen origin | 1–2.5 s |
| diagram-draw | Diagram draw-on | Explain a system or process | Nodes appear, then SVG connectors draw in order | 3–7 s |
| marker-sketch | Marker sketch | Make an abstract idea feel approachable | Fixed rough paths reveal with a marker tip | 2–6 s |
| shape-morph | Shape morph | Show a change of state or category | Two compatible SVG outlines interpolate | 1.5–3 s |
| product-reveal | Product reveal | Introduce a device, object or feature | Layered parts assemble with restrained depth | 2.5–5 s |
| camera-push | Camera push | Focus on one important detail | One time-sampled move toward a focal point | 2–4 s |
| data-build | Data build | Explain a measured comparison | Bars, lines or counts reveal in a deliberate order | 3–6 s |
| ui-spotlight | UI spotlight | Explain an interface action | Focus ring, callout and limited camera crop | 2–5 s |
| particle-accent | Particle accent | Mark a payoff or transition | Small deterministic burst around one focal point | 0.4–1.2 s |
| isometric-stack | Isometric stack | Explain layers or components | Objects build from the base and connect afterward | 3–6 s |
| quiet-hold | Quiet hold | Let a key fact register | Motion settles; the final composition remains still | 1–3 s |

## Required scene record

A scene that uses a template should record:

- templateId
- sceneId
- start and end time
- story purpose
- primary visual
- source data or local assets
- selected variations
- audio cue IDs, if any

Keep this record in the existing scene data. Do not introduce a new runtime or a build step.

## Variation controls

| Dimension | Options to consider |
|---|---|
| Composition | centered, split, diagonal, asymmetric, grid, full-bleed |
| Reveal | draw-on, mask, scale, stagger, assembly, focus shift |
| Depth | flat, layered SVG, CSS perspective, isometric |
| Texture | clean vector, paper-like, restrained sketch, data-led |
| Camera | fixed, push, lateral pan, short parallax |
| Typography | editorial, technical, oversized, compact labels |
| Transition | cut, match-shape, wipe, connector, settle |

## Reuse policy

Do not repeat the same template in adjacent scenes unless continuity is the point. Avoid using the same opening, camera move and transition in every video. Keep a small project-level history note when producing a series so repeated patterns are visible.
