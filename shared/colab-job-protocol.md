# Colab job protocol

Colab is used only as an on-demand interactive compute environment. The skills prepare job files; the user runs the notebook and downloads the result.

## Audio job format

```json
{
  "schema_version": 1,
  "language": "pt-BR",
  "voice": "pf_dora",
  "speed": 1.0,
  "silence_ms": 180,
  "segments": [
    { "id": "scene-01", "text": "Narration text for scene one." }
  ]
}
```

Use one stable, filesystem-safe segment ID per narration beat. The notebook returns `audio/<id>.wav` and an `audio-manifest.json` with the measured duration in seconds.

## Video conversion

The browser can record WebM when supported. If MP4 is required, upload the user's WebM file to the separate interactive conversion notebook. It returns a new MP4 file; it does not expose a service or keep a background process running.

## No remote bridge

Do not start a web server, tunnel, proxy or API endpoint in a managed Colab runtime. Google Colab's managed-runtime restrictions disallow unrelated web-service hosting and may restrict remote control or bypassing the notebook UI. The workflow uses notebook cells and file upload/download only.