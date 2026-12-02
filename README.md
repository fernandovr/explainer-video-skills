# Explainer Video Skills - Windows Edition

> A Windows 11-focused adaptation of the five open-source explainer and motion-design skills originally published by [iart.ai](https://github.com/iart-ai/explainer-video-skills). The original skill concepts and reference materials remain credited to the upstream project; this fork adds Windows-native helpers, packaging fixes and execution-safety guidance.

![Explainer Video Skills showcase](./showcase.gif)

## Included skills

| Skill | Purpose |
|---|---|
| [explainer-video](./skills/explainer-video) | Script, storyboard, animate, narrate and deliver 30-90 second explainers. |
| [diagram-animation](./skills/diagram-animation) | Animate diagrams, flowcharts, architecture maps and charts step by step. |
| [isometric-animation](./skills/isometric-animation) | Create isometric and 2.5D scenes, stacks and exploded diagrams. |
| [whiteboard-animation](./skills/whiteboard-animation) | Create SVG draw-on and handwriting animation with a marker hand. |
| [wrapped-video](./skills/wrapped-video) | Generate personalized, data-driven recap videos from one template. |

## Install in Google Antigravity

### Global installation

Requires Node.js/npm for the Vercel Skills CLI. This installs all five skills globally:

```powershell
npx skills add fernandovr/explainer-video-skills --skill "*" --agent antigravity --global
```

### Project installation

Run from the root of your project:

```powershell
npx skills add fernandovr/explainer-video-skills --skill "*" --agent antigravity
```

Project skills are installed under `.agents\\skills\\`. Global Antigravity skills are stored under `%USERPROFILE%\\.gemini\\config\\skills\\`.

### Manual installation

Copy only the skill folders you need into one of these locations:

- Global: `%USERPROFILE%\\.gemini\\config\\skills\\<skill-name>\\`
- Project: `<project-root>\\.agents\\skills\\<skill-name>\\`

Each skill contains its own `SKILL.md`, references and required PowerShell helpers, so it remains functional when installed by itself.

## Windows-native helper scripts

| Helper | Function | Requirement |
|---|---|---|
| `seek-shot.ps1` | Freeze local HTML at `?t=N` and capture PNG frames | Existing Google Chrome |
| `contact-sheet.ps1` | Combine frames into one horizontal PNG | Built-in .NET image APIs |
| `probe-mp4.ps1` | Inspect and assert MP4 metadata | Existing `ffprobe.exe` on PATH |
| `detect-environment.ps1` | Report local runtime/tool availability | PowerShell |
| `sync-skill-helpers.ps1` | Mirror canonical scripts into skill packages | PowerShell |

Run diagnostics:

```powershell
.\\scripts\\detect-environment.ps1
```

The HTML screenshot helper uses the Google Chrome installation already on your computer. It does not install Playwright, Puppeteer or Chromium. Contact-sheet generation uses .NET and does not require FFmpeg. MP4 metadata validation still needs an existing `ffprobe.exe`; if it is missing, the helper reports that requirement instead of downloading it.

After editing a canonical helper in `scripts\\`, update the packaged copies:

```powershell
.\\scripts\\sync-skill-helpers.ps1
```

## Safety

Read [SECURITY.md](./SECURITY.md) before running generated code or using external assets. Included helpers do not install software, download browser binaries, change system settings or upload project files. Some original animation examples use remote JavaScript libraries; remote assets must be disclosed and approved when network use has not already been authorized.

## Project layout

```text
.
├── .claude-plugin/           # Retained Claude Code marketplace metadata
├── scripts/                  # Canonical PowerShell helper scripts
├── shared/                   # Maintainer checklists and environment conventions
├── skills/
│   ├── explainer-video/
│   ├── diagram-animation/
│   ├── isometric-animation/
│   ├── whiteboard-animation/
│   └── wrapped-video/
├── SECURITY.md
├── CHANGELOG.md
└── LICENSE
```

## Upstream and license

- Original repository: [iart-ai/explainer-video-skills](https://github.com/iart-ai/explainer-video-skills)
- This Windows adaptation: [fernandovr/explainer-video-skills](https://github.com/fernandovr/explainer-video-skills)
- License: MIT. The original [LICENSE](./LICENSE) is preserved.

Original skill content and reference materials are derived from the upstream project. Windows-specific scripts, packaging adjustments and documentation in this fork are maintained separately.
