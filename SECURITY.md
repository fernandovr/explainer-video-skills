# Security and execution policy

This repository targets local browser-based production with optional user-triggered Colab processing.

## Local behavior

- `seek-shot.ps1` opens a supplied local HTML file in the detected or user-selected Google Chrome installation. It uses a temporary Chrome profile and removes only that generated profile.
- `contact-sheet.ps1` reads the image files explicitly passed to it and creates one PNG at the requested output path.
- `detect-environment.ps1` only checks PowerShell and Google Chrome paths.
- `sync-skill-helpers.ps1` copies the two canonical helper scripts into known skill folders.

The included scripts do not install software, download browser binaries, modify PowerShell policy, change registry settings or upload media.

## Runtime and external assets

- Default visual output must not load code or assets from a CDN.
- Use supplied files, inline SVG/CSS/JS and system fonts.
- If a specific remote asset is genuinely necessary, name the host and ask the user before adding it.
- Do not introduce npm packages, build tools, browser automation frameworks or desktop creative applications.
- Do not invoke local FFmpeg, ffprobe or other media encoders.

## Colab boundary

Colab is an optional, temporary interactive compute environment. Do not start an HTTP server, tunnel, proxy, persistent worker, file host or media-serving service from its managed runtime. Do not attempt to bypass Colab policies or notebook UI restrictions.

Supported tasks are executed in notebook cells by the user: upload a job manifest, run inference/conversion, download generated artifacts, then stop the runtime.

Model files and Python packages used by the notebooks are installed in the Colab runtime only, not on Windows.

## Safe operating rules

1. Never install software or packages on the user's Windows computer.
2. Never download Playwright, Puppeteer, Chromium, FFmpeg, Node.js, Blender or other runtimes.
3. Never upload project files, renders, prompts or personal data to third-party services unless the user explicitly requests it.
4. Do not execute downloaded scripts or generated code without inspecting what they do.
5. Do not overwrite existing output files unless the user explicitly asks for replacement.
6. Do not change system-wide PowerShell execution policy.
7. Keep all work inside the active project or paths the user explicitly selected.
8. Report unsupported media formats honestly; do not relabel WebM as MP4.

## Licensing

Check the license of each model, dataset, font, image, sound and code dependency before use. The Kokoro-82M model weights are Apache-2.0; the notebook also uses an open-source phonemizer/runtime dependency. Keep the notebook's attribution and license notes when redistributing it.