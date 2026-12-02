# Browser Scene Recipes for Wrapped Videos

Build each scene as an HTML section whose content comes from the current data record. Keep the same scene structure across all records.

## 1. Data validation

```js
function validateRecord(record) {
  const required = ['id', 'name', 'year', 'heroValue', 'heroLabel'];
  for (const key of required) {
    if (record[key] === undefined || record[key] === null || record[key] === '') {
      throw new Error(`Missing required field: ${key}`);
    }
  }
  if (!Number.isFinite(Number(record.heroValue))) {
    throw new Error('heroValue must be numeric');
  }
  return record;
}
```

## 2. Big-number reveal

Derive the displayed value from timeline seconds. Do not increment from the previously rendered value.

```js
timeline.addRenderer((seconds) => {
  const progress = Math.max(0, Math.min(1, (seconds - 3.2) / 1.1));
  const eased = 1 - Math.pow(1 - progress, 3);
  const current = Math.round(record.heroValue * eased);
  heroNumber.textContent = new Intl.NumberFormat('pt-BR').format(current);
});
```

## 3. Top-X list

Create one row per ranked item. Stagger entrances by start time, not by a chained collection of timers. Preserve the provided rank and order. If values are missing, hide the field or report that the source data is incomplete.

## 4. Percentile or progress bar

Clamp percentages to the valid range only when the input specification requires it. Keep the raw value in the data model and show a truthful label.

## 5. Scene sequencing

Use a scenes array with start/end seconds. Each scene reads the same record object. Keep scene duration and transitions in one timing structure, so the preview, seek harness and recording all share one source of truth.

## 6. Browser recording

On a user click, capture the Canvas with `captureStream(fps)`, add narration from an audio buffer through Web Audio, then record with MediaRecorder. Check MIME support before constructing the recorder. Save the extension based on the actual recorder MIME type.

## 7. Share card

Hold the final card still for at least two seconds. Keep the name, main number, brand mark and CTA inside safe margins. The share card should look like a complete static poster.