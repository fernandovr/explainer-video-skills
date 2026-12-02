[CmdletBinding(SupportsShouldProcess = $true)]
param()

$ErrorActionPreference = "Stop"
$repositoryRoot = Split-Path -Parent $PSScriptRoot
$canonicalScripts = Join-Path $repositoryRoot "scripts"
$skillsRoot = Join-Path $repositoryRoot "skills"

if (-not (Test-Path -LiteralPath $skillsRoot -PathType Container)) {
    throw "Skills directory not found: $skillsRoot"
}

$skillDirectories = Get-ChildItem -LiteralPath $skillsRoot -Directory |
    Where-Object {
        Test-Path -LiteralPath (Join-Path $_.FullName "SKILL.md") -PathType Leaf
    } |
    Sort-Object Name

$helperNames = @("seek-shot.ps1", "contact-sheet.ps1")

foreach ($skill in $skillDirectories) {
    $destinationDirectory = Join-Path $skill.FullName "scripts"
    if (-not (Test-Path -LiteralPath $destinationDirectory -PathType Container)) {
        New-Item -ItemType Directory -Path $destinationDirectory -Force | Out-Null
    }

    foreach ($scriptName in $helperNames) {
        $source = Join-Path $canonicalScripts $scriptName
        $destination = Join-Path $destinationDirectory $scriptName

        if (-not (Test-Path -LiteralPath $source -PathType Leaf)) {
            throw "Canonical helper is missing: $source"
        }

        if ($PSCmdlet.ShouldProcess($destination, "Synchronize packaged helper")) {
            Copy-Item -LiteralPath $source -Destination $destination -Force
            Write-Host ("Updated {0}" -f $destination)
        }
    }
}
