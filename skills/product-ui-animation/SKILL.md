---
name: product-ui-animation
description: Use when the user asks for animated app demonstrations, website walkthroughs, dashboard presentations, software feature explainers, interface mockups, onboarding flows, or product UI motion.
version: 0.1.0
---

# Product UI Animation

Create polished product and software demonstrations as browser-native HTML/CSS/SVG projects. The deliverable should look like a convincing interface presentation without requiring the real application, framework or desktop design tool.

## Scene grammar

- Establish the device/browser frame and product identity.
- Reveal one interface area at a time.
- Demonstrate a small number of meaningful actions: navigation, selection, filtering, form submission, notification or state change.
- Hold the final state long enough to read.
- Use cursor motion only when it clarifies the action; keep cursor speed and click feedback consistent.

## Build rules

- Use semantic HTML and CSS Grid/Flexbox for interface layout.
- Use inline SVG for icons and small diagrams; prefer simple shapes over image-heavy UI.
- Use CSS variables for palette, spacing, radius, shadows and typography.
- Build interaction states explicitly in JavaScript. Never rely on a framework or npm package.
- Keep screenshots legible at the final aspect ratio. Do not cram a full desktop dashboard into a phone composition.
- Use the Browser Motion Core timeline for cursor, panel, tooltip and transition timing.
- Avoid excessive blur, glass effects, fake browser chrome and unnecessary decorative motion unless the brief asks for them.

## Authenticity

A UI demo is a designed simulation, not a real product integration. Do not present fabricated metrics, user data, or functionality as genuine. Use placeholder data only when clearly appropriate to the request.

## Output and inspection

Deliver a standalone HTML project. Capture screenshots at each important interaction state with `?t=N`. Verify that text, icons, cursor and highlighted controls remain inside the safe area.

For a video, use browser-native recording and check the resulting file type. Keep source HTML/CSS/JS editable.
