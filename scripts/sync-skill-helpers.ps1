[CmdletBinding(SupportsShouldProcess=$true)]
param()
$ErrorActionPreference="Stop"
$root=Split-Path -Parent $PSScriptRoot
$canonical=Join-Path $root "scripts"
$map=@{
 "explainer-video"=@("contact-sheet.ps1","probe-mp4.ps1")
 "diagram-animation"=@("seek-shot.ps1","contact-sheet.ps1")
 "isometric-animation"=@("seek-shot.ps1","contact-sheet.ps1")
 "whiteboard-animation"=@("seek-shot.ps1","contact-sheet.ps1")
 "wrapped-video"=@("contact-sheet.ps1","probe-mp4.ps1")
}
foreach($skill in $map.Keys){
 $destDir=Join-Path $root ("skills\{0}\scripts" -f $skill)
 if(-not(Test-Path -LiteralPath $destDir -PathType Container)){New-Item -ItemType Directory -Path $destDir -Force|Out-Null}
 foreach($name in $map[$skill]){
  $src=Join-Path $canonical $name;$dest=Join-Path $destDir $name
  if(-not(Test-Path -LiteralPath $src -PathType Leaf)){throw "Canonical helper is missing: $src"}
  if($PSCmdlet.ShouldProcess($dest,"Synchronize packaged helper")){Copy-Item -LiteralPath $src -Destination $dest -Force;Write-Host "Updated $dest"}
 }
}
