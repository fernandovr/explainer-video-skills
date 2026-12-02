[CmdletBinding(SupportsShouldProcess = $true)]
param()

$ErrorActionPreference = "Stop"
$repositoryRoot = Split-Path -Parent $PSScriptRoot
$canonicalScripts = Join-Path $repositoryRoot "scripts"

$skillNames = @(
    "browser-motion-core",
    "explainer-video",
    "diagram-animation",
    "isometric-animation",
    "whiteboard-animation",
    "wrapped-video",
    "kinetic-typography",
    "product-ui-animation",
    "brand-motion",
    "lightweight-3d-motion",
    "map-animation",
    "character-animation",
    "colab-audio-narration"
)

$helperNames = @("seek-shot.ps1", "contact-sheet.ps1")

foreach ($skillName in $skillNames) {
    $destinationDirectory = Join-Path $repositoryRoot ("skills\{0}\scripts" -f $skillName)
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
