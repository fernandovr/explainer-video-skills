# Windows browser helper toolkit

These PowerShell helpers use only Windows PowerShell/.NET and the Google Chrome installation already present on the computer. They do not install or download software.

| Script | Purpose | Requirement |
|---|---|---|
| seek-shot.ps1 | Opens local HTML at ?t=N and captures PNG frames | Existing Google Chrome |
| contact-sheet.ps1 | Tiles frames into one horizontal PNG | .NET System.Drawing on Windows |
| detect-environment.ps1 | Reports PowerShell and Chrome availability | PowerShell |
| sync-skill-helpers.ps1 | Mirrors the two helpers into every skill folder containing SKILL.md | PowerShell |

## Usage

    .\scripts\seek-shot.ps1 .\anim.html 0 1.5 3
    .\scripts\contact-sheet.ps1 .\sheet.png .\frame-0.png .\frame-1.5.png .\frame-3.png
    .\scripts\detect-environment.ps1

Use -Force with screenshot/contact-sheet helpers only when replacing an existing output is intentional.

## Skill packaging

Each Agent Skill is independently installable. The same helpers are copied into each skill's scripts directory so the skill does not depend on the repository root being present after installation.

After editing a canonical helper, synchronize the packaged copies:

    .\scripts\sync-skill-helpers.ps1

The sync script discovers every directory under skills that contains a SKILL.md file. New skills are included automatically; there is no hard-coded skill list. It updates only helper files under those skill directories and does not change user projects or install anything.

## Requirements and limitations

- seek-shot.ps1 detects Chrome in common Windows installation paths or on PATH. Pass -ChromePath or set CHROME_PATH to select another installation. It uses a temporary Chrome profile and removes that generated folder afterward.
- Screenshot timing uses the HTML page's own ?t=N seek harness. Chrome's --timeout flag lets the page settle before capture.
- contact-sheet.ps1 requires input images with the same height and preserves their native pixel dimensions.
- Both image helpers refuse to overwrite existing output unless -Force is supplied.
- MP4 probing and local media encoding are intentionally not included. Use browser-native recording, or the optional Colab notebook for format conversion.
