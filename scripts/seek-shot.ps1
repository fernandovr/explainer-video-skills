[CmdletBinding()]
param(
 [Parameter(Mandatory=$true,Position=0)][string]$HtmlPath,
 [Parameter(Position=1,ValueFromRemainingArguments=$true)][string[]]$Times,
 [ValidateRange(320,7680)][int]$Width=1280,
 [ValidateRange(240,4320)][int]$Height=720,
 [ValidateRange(0,60000)][int]$WaitMilliseconds=800,
 [string]$OutputDirectory=(Get-Location).Path,
 [string]$ChromePath,
 [switch]$Force
)
$ErrorActionPreference="Stop"
function Find-Chrome {
 param([string]$ExplicitPath)
 $candidates=@()
 if($ExplicitPath){$candidates+=$ExplicitPath}
 if($env:CHROME_PATH){$candidates+=$env:CHROME_PATH}
 $pf86=[Environment]::GetEnvironmentVariable("ProgramFiles(x86)")
 $candidates+=@(
  (Join-Path $env:ProgramFiles "Google\Chrome\Application\chrome.exe"),
  (Join-Path $pf86 "Google\Chrome\Application\chrome.exe"),
  (Join-Path $env:LOCALAPPDATA "Google\Chrome\Application\chrome.exe"),
  (Join-Path $env:ProgramW6432 "Google\Chrome\Application\chrome.exe")
 )
 $cmd=Get-Command "chrome.exe" -CommandType Application -ErrorAction SilentlyContinue|Select-Object -First 1
 if($cmd){$candidates+=$cmd.Source}
 foreach($p in ($candidates|Where-Object{$_}|Select-Object -Unique)){
  $p=$p.Trim('"')
  if(Test-Path -LiteralPath $p -PathType Leaf){return (Resolve-Path -LiteralPath $p).Path}
 }
 throw "Google Chrome not found. Install Chrome yourself or pass -ChromePath / set CHROME_PATH. No browser is downloaded."
}
if(-not(Test-Path -LiteralPath $HtmlPath -PathType Leaf)){throw "HTML file not found: $HtmlPath"}
$html=(Resolve-Path -LiteralPath $HtmlPath).Path
if([IO.Path]::GetExtension($html) -notin @(".html",".htm")){throw "Input must be an .html or .htm file."}
$chrome=Find-Chrome -ExplicitPath $ChromePath
$outDir=[IO.Path]::GetFullPath($OutputDirectory)
if(-not(Test-Path -LiteralPath $outDir -PathType Container)){New-Item -ItemType Directory -Path $outDir -Force|Out-Null}
if(-not $Times -or $Times.Count -eq 0){$Times=@("0","1.5","3")}
$profile=Join-Path ([IO.Path]::GetTempPath()) ("explainer-chrome-"+[Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $profile|Out-Null
try{
 foreach($t in $Times){
  $seconds=0.0
  if(-not [double]::TryParse($t,[Globalization.NumberStyles]::Float,[Globalization.CultureInfo]::InvariantCulture,[ref]$seconds) -or [double]::IsNaN($seconds) -or [double]::IsInfinity($seconds) -or $seconds -lt 0){throw "Invalid time '$t'. Use non-negative seconds and a dot decimal separator."}
  $safe=$t -replace "[^0-9A-Za-z._-]","_"
  $out=Join-Path $outDir ("frame-{0}.png" -f $safe)
  if((Test-Path -LiteralPath $out) -and -not $Force){throw "Output already exists: $out. Choose another output directory or pass -Force."}
  $uriBuilder=[System.UriBuilder]::new([System.Uri]::new($html))
  $uriBuilder.Query="t=$([Uri]::EscapeDataString($t))"
  $chromeArgs=@("--headless","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=1","--window-size=$Width,$Height","--timeout=$WaitMilliseconds","--screenshot=$out","--user-data-dir=$profile","--no-first-run","--no-default-browser-check","--disable-background-networking","--disable-component-update","--disable-sync",$uriBuilder.Uri.AbsoluteUri)
  Write-Host ("Capturing t={0}s with installed Chrome..." -f $t)
  & $chrome @chromeArgs
  $code=$LASTEXITCODE
  if($code -ne 0){throw "Chrome exited with code $code at t=$t."}
  if(-not(Test-Path -LiteralPath $out -PathType Leaf)){throw "Chrome did not create screenshot: $out"}
  Write-Host ("  t={0}s -> {1}" -f $t,$out)
 }
}
finally{
 if(Test-Path -LiteralPath $profile){Remove-Item -LiteralPath $profile -Recurse -Force -ErrorAction SilentlyContinue}
}
