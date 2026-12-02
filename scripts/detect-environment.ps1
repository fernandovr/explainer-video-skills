[CmdletBinding()]
param([switch]$Json)

$ErrorActionPreference = "Stop"

$programFilesX86 = [Environment]::GetEnvironmentVariable("ProgramFiles(x86)")
$candidates = @(
    (Join-Path $env:ProgramFiles "Google\Chrome\Application\chrome.exe"),
    (Join-Path $programFilesX86 "Google\Chrome\Application\chrome.exe"),
    (Join-Path $env:LOCALAPPDATA "Google\Chrome\Application\chrome.exe"),
    (Join-Path $env:ProgramW6432 "Google\Chrome\Application\chrome.exe")
)

$command = Get-Command "chrome.exe" -CommandType Application -ErrorAction SilentlyContinue |
    Select-Object -First 1
if ($command) { $candidates += $command.Source }

$chromePath = $null
foreach ($candidate in ($candidates | Where-Object { $_ } | Select-Object -Unique)) {
    if (Test-Path -LiteralPath $candidate -PathType Leaf) {
        $chromePath = (Resolve-Path -LiteralPath $candidate).Path
        break
    }
}

$result = [pscustomobject]@{
    OperatingSystem = [Environment]::OSVersion.VersionString
    PowerShellVersion = $PSVersionTable.PSVersion.ToString()
    PowerShellEdition = $PSVersionTable.PSEdition
    GoogleChrome = [pscustomobject]@{
        Available = [bool]$chromePath
        Path = $chromePath
    }
    Notes = @(
        "Read-only diagnostic. No software is installed, downloaded or updated.",
        "Chrome is used for local HTML screenshots and browser-native visual production.",
        "No Node.js, FFmpeg, ffprobe, Remotion, Blender or other media software is required."
    )
}

if ($Json) {
    $result | ConvertTo-Json -Depth 4
}
else {
    Write-Host ("OS: {0}" -f $result.OperatingSystem)
    Write-Host ("PowerShell: {0} ({1})" -f $result.PowerShellVersion, $result.PowerShellEdition)
    if ($chromePath) {
        Write-Host ("Google Chrome: {0}" -f $chromePath)
    }
    else {
        Write-Warning "Google Chrome was not found in common installation paths or PATH."
    }
    foreach ($note in $result.Notes) { Write-Host ("- {0}" -f $note) }
}
