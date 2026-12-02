[CmdletBinding()]
param(
 [Parameter(Mandatory=$true,Position=0)][string]$FilePath,
 [Parameter(Position=1)][string]$ExpectedResolution,
 [Parameter(Position=2)][double]$ExpectedFps
)
$ErrorActionPreference="Stop"
if(-not(Test-Path -LiteralPath $FilePath -PathType Leaf)){throw "Video file not found: $FilePath"}
$file=(Resolve-Path -LiteralPath $FilePath).Path
$ff=Get-Command "ffprobe.exe" -CommandType Application -ErrorAction SilentlyContinue|Select-Object -First 1
if(-not $ff){$ff=Get-Command "ffprobe" -CommandType Application -ErrorAction SilentlyContinue|Select-Object -First 1}
if(-not $ff){throw "ffprobe was not found on PATH. Install FFmpeg/ffprobe manually for MP4 metadata checks. Nothing was downloaded."}
$ffArgs=@("-v","error","-select_streams","v:0","-show_entries","stream=width,height,codec_name,r_frame_rate:format=duration","-of","json",$file)
$json=& $ff.Source @ffArgs 2>$null
$code=$LASTEXITCODE
if($code -ne 0){throw "ffprobe failed with exit code $code for '$file'."}
$text=($json|Out-String).Trim()
if(-not $text){throw "ffprobe returned no metadata."}
try{$meta=$text|ConvertFrom-Json}catch{throw "Could not parse ffprobe JSON: $($_.Exception.Message)"}
$s=$meta.streams|Select-Object -First 1
if(-not $s){throw "No video stream found in '$file'."}
$w=[int]$s.width;$h=[int]$s.height;$codec=[string]$s.codec_name;$rate=[string]$s.r_frame_rate
$fps=0.0;$parts=$rate -split "/"
if($parts.Count -eq 2){
 $num=0.0;$den=0.0
 [void][double]::TryParse($parts[0],[Globalization.NumberStyles]::Float,[Globalization.CultureInfo]::InvariantCulture,[ref]$num)
 [void][double]::TryParse($parts[1],[Globalization.NumberStyles]::Float,[Globalization.CultureInfo]::InvariantCulture,[ref]$den)
 if($den -gt 0){$fps=$num/$den}
}else{[void][double]::TryParse($rate,[Globalization.NumberStyles]::Float,[Globalization.CultureInfo]::InvariantCulture,[ref]$fps)}
$duration=0.0
[void][double]::TryParse([string]$meta.format.duration,[Globalization.NumberStyles]::Float,[Globalization.CultureInfo]::InvariantCulture,[ref]$duration)
$c=[Globalization.CultureInfo]::InvariantCulture
$fpsText=$fps.ToString("0.####",$c);$durationText=$duration.ToString("0.00",$c)
Write-Host ("{0}: {1}x{2}  {3}  {4} fps  {5}s" -f (Split-Path -Leaf $file),$w,$h,$codec,$fpsText,$durationText)
$failed=$false
if($ExpectedResolution){
 $actual="{0}x{1}" -f $w,$h
 if($actual -ne $ExpectedResolution){Write-Host "FAIL: resolution $actual does not match expected $ExpectedResolution";$failed=$true}
}
if($PSBoundParameters.ContainsKey("ExpectedFps") -and [Math]::Abs($fps-$ExpectedFps) -ge 0.5){
 Write-Host "FAIL: fps $fpsText does not match expected $ExpectedFps";$failed=$true
}
if($codec -ne "h264"){Write-Warning "Codec is '$codec', not H.264. Confirm target-platform support."}
if($failed){throw "MP4 validation failed."}
Write-Host "OK: requested video specifications passed."
