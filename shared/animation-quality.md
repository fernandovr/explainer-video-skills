# Animation quality checklist

- Every movement has a clear purpose and supports the message.
- Easing, duration and spacing are consistent.
- Motion hierarchy is clear: primary action first, supporting motion second, decoration last.
- Text remains readable during motion and in frozen frames.
- Transitions preserve spatial continuity unless a deliberate scene change is intended.
- No clipped elements, off-canvas content, layout shifts, font flashes or accidental overlaps.
- Reduced-motion preferences present the completed composition or a clear static state.
- Browser animation can be frozen at exact moments for inspection.
- Canvas renderers are deterministic and do not depend on prior frames.
- Browser recording format is detected and reported honestly.