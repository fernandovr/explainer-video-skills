# Animation quality checklist

- Every movement has a clear purpose and supports the message.
- Easing, duration and spacing are consistent; avoid arbitrary easing changes.
- Motion hierarchy is clear: primary action first, supporting motion second, decoration last.
- Text remains readable during motion and in frozen frames.
- Transitions preserve spatial continuity unless a deliberate scene change is intended.
- No clipped elements, off-canvas content, layout shifts, font flashes or accidental overlaps.
- Reduced-motion preferences present the completed composition or a clearly understandable static state.
- Browser animation can be frozen at exact moments for inspection.
- Remotion animation is driven by frame state rather than timers, random values or wall-clock time.
