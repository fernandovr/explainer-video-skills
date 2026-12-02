# Security and execution policy

This fork is intended for local creative and development workflows on Windows 11. Its helper scripts are deliberately conservative.

## Included scripts

- `seek-shot.ps1` opens a supplied local HTML file in the detected or user-selected Google Chrome installation. It uses a temporary Chrome profile and removes only that generated profile.
- `contact-sheet.ps1` reads the image files explicitly passed to it and creates one PNG at the requested output path.
- `probe-mp4.ps1` invokes an existing `ffprobe` executable to read metadata from the MP4 explicitly passed to it.
- `detect-environment.ps1` checks local executable paths and reports them.
- `sync-skill-helpers.ps1` copies canonical helper scripts into the known skill helper folders.

These scripts do not install software, download browser binaries, modify PowerShell policy, change registry settings, or upload media.

## External dependencies and network access

The original skill examples may reference remote CDNs for libraries such as GSAP or Three.js. A local HTML page can therefore make network requests when Chrome renders it. Prefer local assets. Before using remote URLs, explain which host is required and obtain approval when network use has not already been authorized.

Commands such as `npx remotion`, `npx tsx`, or package installation commands can download npm packages when not present locally. Check the project's existing dependencies first. Do not install packages or download dependencies without the user's authorization.

## Safe operating rules

1. Do not install Playwright, Puppeteer, Chromium, FFmpeg, Node.js, or any other dependency automatically.
2. Do not replace the user's installed Chrome or change its settings.
3. Do not upload source files, renders, prompts, or personal data to third-party services unless explicitly requested.
4. Do not execute downloaded scripts or generated code without inspecting what they do.
5. Do not overwrite existing output files unless the user explicitly asks for replacement. Image helpers enforce this with an opt-in `-Force` switch.
6. Do not change system-wide execution policy. If Windows blocks a downloaded script, explain the cause and let the user decide whether to unblock that specific reviewed file.
7. Keep all work inside the active project or paths the user explicitly selected.

## Reporting

When an optional dependency is missing, report it and offer a manual installation path. Never silently substitute a cloud service or start an automatic download.
