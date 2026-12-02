# Animation quality checklist

- Every movement has a clear purpose and supports the message.
- Easing, duration and spacing are consistent.
- Motion hierarchy is clear: primary action first, supporting motion second, decoration last.
- Text remains readable during motion and in frozen frames.
- Text splitting preserves whitespace, punctuation, accents and accessible reading order.
- Transitions preserve spatial continuity unless a deliberate scene change is intended.
- SVG drawing and marker-hand motion use the same progress value.
- Procedural sketch paths and generative layouts use fixed seeds.
- Shape morphs use compatible path direction, start points and open/closed state.
- Camera movement tracks one focal subject and keeps the HUD separate.
- Sound effects reinforce important events without masking narration.
- No clipped elements, off-canvas content, layout shifts, font flashes or accidental overlaps.
- Reduced-motion preferences present the completed composition or a clear static state.
- Browser animation can be frozen at exact moments for inspection.
- Canvas renderers are deterministic and do not depend on prior frames.
- Browser recording format is detected and reported honestly.
