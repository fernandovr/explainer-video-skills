# Changelog

## 0.2.0 - Windows 11 adaptation

- Replaced POSIX Bash helpers with PowerShell scripts.
- Replaced Playwright screenshots with the user's installed Google Chrome Headless.
- Removed the automatic Playwright/Chromium download path.
- Replaced FFmpeg contact-sheet stitching with a Windows/.NET image helper.
- Kept MP4 inspection dependent on an existing `ffprobe`; no automatic download.
- Added local environment detection and helper synchronization.
- Packaged helper scripts inside each skill for independent installation.
- Corrected helper paths and verification instructions across all five skills.
- Added Windows installation and execution-safety documentation.
- Preserved the original MIT license and upstream attribution.
