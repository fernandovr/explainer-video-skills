[CmdletBinding()]
param(
 [Parameter(Mandatory=$true,Position=0)][string]$OutputPath,
 [Parameter(Mandatory=$true,Position=1,ValueFromRemainingArguments=$true)][string[]]$ImagePaths,
 [switch]$Force
)
$ErrorActionPreference="Stop"
if($ImagePaths.Count -lt 1){throw "Usage: .\contact-sheet.ps1 <output.png> <frame.png> [frame.png ...]"}
$inputs=@()
foreach($p in $ImagePaths){
 if(-not(Test-Path -LiteralPath $p -PathType Leaf)){throw "Input image not found: $p"}
 $inputs+=(Resolve-Path -LiteralPath $p).Path
}
$out=[IO.Path]::GetFullPath($OutputPath)
if((Test-Path -LiteralPath $out) -and -not $Force){throw "Output exists: $out. Choose another name or pass -Force."}
$parent=Split-Path -Parent $out
if($parent -and -not(Test-Path -LiteralPath $parent -PathType Container)){New-Item -ItemType Directory -Path $parent -Force|Out-Null}
Add-Type -AssemblyName System.Drawing
$images=New-Object 'System.Collections.Generic.List[System.Drawing.Image]'
$canvas=$null;$graphics=$null
try{
 foreach($p in $inputs){$images.Add([System.Drawing.Image]::FromFile($p))}
 $height=$images[0].Height;$width=0
 foreach($img in $images){
  if($img.Height -ne $height){throw "All input frames must have the same height. Found $($img.Width)x$($img.Height), expected height $height."}
  $width+=$img.Width
 }
 if($width -gt 30000 -or $height -gt 30000){throw "Combined image dimensions are too large."}
 $canvas=New-Object System.Drawing.Bitmap($width,$height)
 $graphics=[System.Drawing.Graphics]::FromImage($canvas)
 $graphics.Clear([System.Drawing.Color]::Black)
 $x=0
 foreach($img in $images){$graphics.DrawImageUnscaled($img,$x,0);$x+=$img.Width}
 $canvas.Save($out,[System.Drawing.Imaging.ImageFormat]::Png)
 Write-Host ("Created contact sheet ({0} frame(s)): {1}" -f $images.Count,$out)
}
finally{
 if($graphics){$graphics.Dispose()}
 if($canvas){$canvas.Dispose()}
 foreach($img in $images){$img.Dispose()}
}
