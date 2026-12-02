# Windows 11 environment

## Supported local baseline

- Windows 11.
- Google Chrome already installed.
- Windows PowerShell 5.1 or PowerShell 7.
- No local media encoding or AI model installation.

## Local runtime behavior

Visual production runs in the browser using HTML/CSS/SVG/Canvas and plain JavaScript. Chrome is used for preview and headless screenshots. PowerShell helpers use built-in Windows/.NET APIs.

Do not require Node.js, npm, Python, FFmpeg, ffprobe, Playwright, Puppeteer, Blender, a GPU or any other local media runtime.

## PowerShell conventions

Use quoted literal paths for user-selected files. Keep output paths explicit. Never change machine-wide execution policy. The helper scripts refuse to overwrite existing outputs unless the user passes an explicit force switch.