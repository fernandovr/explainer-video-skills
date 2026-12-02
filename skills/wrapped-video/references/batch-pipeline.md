# Wrapped Video Data Pipeline — Browser Native

Use a validated data file and one standalone HTML template. This replaces a package-driven render pipeline.

## 1. Prepare the data

- Keep one object per person, account, team or reporting period.
- Include a stable ID so exported files can be named consistently.
- Normalize dates, numbers and missing values before visual rendering.
- Validate required fields with plain JavaScript.
- Never fabricate missing stats or percentages.

## 2. Preview one representative record

Embed one representative record in the HTML and inspect every scene before preparing a large batch. Use the browser seek harness to inspect start, middle and end frames.

## 3. Render records

Use the same HTML template and replace only the record data. Each record must produce the same scene order and visual grammar. If the batch is large, process a small number at a time to keep browser memory controlled.

Browser-native MediaRecorder can create a video per record when the user starts the export. The browser may restrict repeated automatic downloads; do not bypass that behavior. Prefer one explicit export action per record unless the user's Chrome setup clearly supports the controlled batch.

## 4. File naming

Use a sanitized stable ID, for example `wrapped-<record-id>.webm`. Do not include names, emails or other personal data in filenames unless the user explicitly requests it.

## 5. Verification

Verify one representative video completely, then verify a sample from the remaining records. Check the exact numbers, ranking, captions, accent colors, duration, safe margins and final share card.

## 6. Limitations

Browser recording format and codec support vary. WebM is the expected fallback; do not label a file as MP4 unless the recorder actually produced MP4. Use the interactive Colab conversion notebook when an MP4 is mandatory.