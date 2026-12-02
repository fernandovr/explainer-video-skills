# Windows 11 environment

## Supported baseline

- Windows 11
- Windows PowerShell 5.1 or PowerShell 7
- Google Chrome installed locally for HTML screenshots
- Node.js/npm only for workflows that already use Remotion or TypeScript tooling
- Optional FFmpeg/ffprobe for encoded MP4 metadata inspection

## Runtime behavior

Included helpers never download or install dependencies. Chrome is discovered from common installation locations, PATH, or `CHROME_PATH`. MP4 probing uses an existing `ffprobe.exe` on PATH.

Helper scripts are packaged inside each skill because an Agent Skills installer can install one skill without the repository's root-level `scripts\\` folder.

Use literal file paths when dealing with user-selected files. Quote paths containing spaces. Keep output paths explicit. Do not use Bash-only syntax in Windows instructions or change machine-wide execution policy as a workaround.
