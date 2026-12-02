# Windows helper toolkit

These PowerShell helpers replace the original POSIX shell scripts. They are designed for Windows 11 and do not install packages, download browsers, or send project files anywhere.

| Script | Purpose | Requirement |
|---|---|---|
| `seek-shot.ps1` | Opens local HTML at `?t=N` and captures PNG frames | Existing Google Chrome |
| `contact-sheet.ps1` | Tiles frames into one horizontal PNG | .NET `System.Drawing` on Windows |
| `probe-mp4.ps1` | Checks MP4 resolution, codec, FPS and duration | Existing `ffprobe.exe` on PATH |
| `detect-environment.ps1` | Reports local runtime and tool availability | PowerShell |
| `sync-skill-helpers.ps1` | Mirrors canonical helpers into skill packages | PowerShell |

## Usage

```powershell
.\\scripts\\seek-shot.ps1 .\\anim.html 0 1.5 3
.\\scripts\\contact-sheet.ps1 .\\sheet.png .\\frame-0.png .\\frame-1.5.png .\\frame-3.png
.\\scripts\\probe-mp4.ps1 .\\out\\short.mp4 1080x1920 30
.\\scripts\\detect-environment.ps1
```

Use `-Force` with screenshot/contact-sheet helpers only when replacing an existing output is intentional.

## Skill packaging

Each Agent Skill must be self-contained after installation. Helper files are mirrored into the `scripts\\` folder of the skills that use them. The root `scripts\\` directory is the canonical source.

After editing a canonical helper, synchronize the packaged copies:

```powershell
.\\scripts\\sync-skill-helpers.ps1
```

The sync script updates only the known helper files inside the skill folders. It does not change user projects or install anything.

## Requirements and limitations

- `seek-shot.ps1` detects Chrome in common Windows installation paths or on PATH. Pass `-ChromePath` or set `CHROME_PATH` to select another installation. It creates a temporary Chrome profile and removes that generated folder afterward.
- Screenshot timing uses the HTML page's own `?t=N` seek harness. Chrome's `--timeout` flag lets the page settle before capture.
- `contact-sheet.ps1` requires input images with the same height and preserves their native pixel dimensions.
- `probe-mp4.ps1` calls an already-installed `ffprobe`. If it is missing, the helper reports the requirement and stops; it never downloads it.
- Helpers refuse to overwrite an existing output unless `-Force` is supplied.
