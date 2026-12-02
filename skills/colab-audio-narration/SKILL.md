---
name: colab-audio-narration
description: Use when an explainer, product demo, whiteboard animation, recap or other visual production needs AI narration generated in the user's on-demand Google Colab notebook.
version: 0.3.0
---

# Colab Audio Narration

Prepare narration jobs for the user's interactive Google Colab notebook. Heavy TTS inference runs in the temporary Colab runtime, never on the Windows computer.

## Execution boundary

Google Colab managed runtimes restrict file hosting, media serving and unrelated web-service offerings. Do not start Flask/FastAPI, an HTTP listener, a public tunnel, Cloudflare Tunnel, ngrok or a background API server in Colab. Do not make the notebook a persistent endpoint.

Supported workflow:
1. The video skill writes `audio-job.json` into the project.
2. The user opens `notebooks/kokoro-audio-narration.ipynb` in Google Colab.
3. The user uploads the JSON and runs the generation cell.
4. The notebook returns a ZIP with WAV segments and `audio-manifest.json`.
5. The user places the extracted audio folder into the project. The video skill reads the manifest and synchronizes scenes to measured audio durations.

If browser automation is available in Antigravity, it may assist with the visible notebook UI. Do not assume or invent a tunnel URL or API endpoint.

## Job manifest

Use this schema:

```json
{
  "schema_version": 1,
  "language": "pt-BR",
  "voice": "pf_dora",
  "speed": 1.0,
  "silence_ms": 180,
  "segments": [
    { "id": "scene-01", "text": "Primeira frase da narração." }
  ]
}
```

Use one segment per scene or meaningful narration beat. IDs must be unique, filesystem-safe and stable across revisions. Use `pt-BR` for Brazilian Portuguese. Initial supported language codes and voices are documented in the notebook.

## Returned artifacts

The notebook produces:
- `audio/<segment-id>.wav` at 24 kHz;
- `audio-manifest.json` with segment IDs, source text, voice, sample rate and measured duration;
- one ZIP package for download.

Use measured WAV duration to determine scene timing. Do not infer audio length from word count when the manifest is available.

## Model and licensing

The notebook uses Kokoro-82M, distributed under Apache-2.0. Brazilian Portuguese voices include `pf_dora`, `pm_alex` and `pm_santa`. Voice availability and quality vary; preview the voices before choosing a production voice.

Do not clone or imitate a specific person's voice. Use the model's provided voices.

## Fallback

If the user does not want to open Colab or the runtime is unavailable, keep narration as an optional step. Do not silently switch to a paid API or Windows text-to-speech.
