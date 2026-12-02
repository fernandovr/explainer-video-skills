# Diagram and Chart Recipes — Native Browser

All recipes use SVG, CSS and plain JavaScript. No chart library, animation framework or build tool is required.

## 1. Progressive node and edge reveal

Use one timeline to reveal nodes first, connectors second and labels last.

```html
<svg viewBox="0 0 800 360" role="img" aria-label="Process diagram">
  <path class="edge" d="M170 170 H330 M470 170 H630" />
  <g class="node" transform="translate(80 120)"><rect width="90" height="100" rx="12"/><text x="45" y="55">Input</text></g>
  <g class="node" transform="translate(330 120)"><rect width="140" height="100" rx="12"/><text x="70" y="55">Process</text></g>
  <g class="node" transform="translate(630 120)"><rect width="90" height="100" rx="12"/><text x="45" y="55">Output</text></g>
</svg>
```

```js
const timeline = new BrowserMotionTimeline();
const edges = [...document.querySelectorAll('.edge')];
const nodes = [...document.querySelectorAll('.node')];
const labels = [...document.querySelectorAll('.node text')];

for (const edge of edges) {
  const length = edge.getTotalLength();
  edge.style.strokeDasharray = length;
  edge.style.strokeDashoffset = length;
  timeline.animate(edge,
    [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
    { at: 1.0, duration: 700, easing: 'linear' });
}
nodes.forEach((node, index) => timeline.animate(node,
  [{ opacity: 0, transform: 'translateY(18px) scale(.94)' },
   { opacity: 1, transform: 'translateY(0) scale(1)' }],
  { at: index * 0.18, duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }
));
labels.forEach(label => timeline.animate(label,
  [{ opacity: 0 }, { opacity: 1 }],
  { at: 1.7, duration: 250 }
));
timeline.startFromQuery();
```

## 2. Moving dot on a connector

Calculate the marker position from the path every time the timeline renders.

```js
const path = document.querySelector('.edge');
const dot = document.querySelector('.flow-dot');
const length = path.getTotalLength();
path.style.strokeDasharray = length;
path.style.strokeDashoffset = length;

timeline.animate(path,
  [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
  { at: 0.5, duration: 1600, easing: 'linear' }
);

timeline.addRenderer((seconds) => {
  const progress = Math.max(0, Math.min(1, (seconds - 0.5) / 1.6));
  const point = path.getPointAtLength(length * progress);
  dot.setAttribute('cx', point.x);
  dot.setAttribute('cy', point.y);
});
```

## 3. Bar chart

Set final dimensions from the actual data, then animate each bar from zero.

```js
const values = [42, 68, 54, 91];
const maxValue = Math.max(...values);
const bars = [...document.querySelectorAll('.bar')];

bars.forEach((bar, index) => {
  const finalScale = values[index] / maxValue;
  timeline.animate(bar,
    [{ transform: 'scaleY(0)' }, { transform: `scaleY(${finalScale})` }],
    { at: 0.35 + index * 0.14, duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)' }
  );
});
```

Use `transform-origin: bottom` for each bar. Add labels after the bars reach a readable height.

## 4. SVG line chart

Use `getTotalLength()` once after the SVG is laid out. Animate the dash offset from full length to zero. Keep the original data points available so tooltips or labels show exact values.

## 5. Count-up

Use the master renderer to derive the numeric value from time. Never increment from the previously displayed number.

```js
const start = 0;
const end = 12840;
const startAt = 1.2;
const duration = 1.4;
const number = document.querySelector('.metric');

timeline.addRenderer((seconds) => {
  const p = Math.max(0, Math.min(1, (seconds - startAt) / duration));
  const eased = 1 - Math.pow(1 - p, 3);
  const value = Math.round(start + (end - start) * eased);
  number.textContent = new Intl.NumberFormat('pt-BR').format(value);
});
```

## 6. Sequence diagram

Place lifelines as SVG paths and messages as horizontal SVG paths. Reveal lifelines first, message arrows in chronological order, then activation bars and labels. Keep message IDs and timing in a data array so the same source controls both layout and reveal.

## 7. Architecture diagram

Keep each service as a named SVG group, connections as separate paths and labels as independent text nodes. Use a stable grid. Highlight the current service while reducing the opacity of unrelated nodes; never move the entire diagram just to emphasize one node.

## Deterministic review

Add the Browser Motion Core timeline and seek harness. Inspect the beginning, every important state transition and the final diagram using `seek-shot.ps1` and `contact-sheet.ps1`.