# Google Colab notebooks

These notebooks are optional processing tools for the visual skills. They run only when the user opens the notebook and executes its cells.

- `kokoro-audio-narration.ipynb`: uploads `audio-job.json`, generates scene WAV files with Kokoro-82M and returns a ZIP with `audio-manifest.json`.
- `webm-to-mp4-colab.ipynb`: uploads a browser-generated WebM file, converts it to MP4 in the temporary Colab runtime and returns the converted file.

No notebook starts an HTTP server, tunnel, proxy or persistent worker. Do not expose Colab as an API. The workflow is interactive and uses notebook file upload/download controls.