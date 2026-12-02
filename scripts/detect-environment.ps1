[CmdletBinding()]
param([switch]$Json)
$ErrorActionPreference="Stop"
function Find-Tool{
 param([string]$Name)
 $c=Get-Command $Name -CommandType Application -ErrorAction SilentlyContinue|Select-Object -First 1
 if($c){return [pscustomobject]@{Name=$Name;Available=$true;Path=$c.Source}}
 return [pscustomobject]@{Name=$Name;Available=$false;Path=$null}
}
$pf86=[Environment]::GetEnvironmentVariable("ProgramFiles(x86)")
$candidates=@(
 (Join-Path $env:ProgramFiles "Google\Chrome\Application\chrome.exe"),
 (Join-Path $pf86 "Google\Chrome\Application\chrome.exe"),
 (Join-Path $env:LOCALAPPDATA "Google\Chrome\Application\chrome.exe"),
 (Join-Path $env:ProgramW6432 "Google\Chrome\Application\chrome.exe")
)
$cmd=Get-Command "chrome.exe" -CommandType Application -ErrorAction SilentlyContinue|Select-Object -First 1
if($cmd){$candidates+=$cmd.Source}
$chrome=$null
foreach($p in ($candidates|Where-Object{$_}|Select-Object -Unique)){if(Test-Path -LiteralPath $p -PathType Leaf){$chrome=(Resolve-Path -LiteralPath $p).Path;break}}
$tools=@(
 [pscustomobject]@{Name="Google Chrome";Available=[bool]$chrome;Path=$chrome},
 (Find-Tool "node.exe"),(Find-Tool "npm.cmd"),(Find-Tool "npx.cmd"),
 (Find-Tool "ffmpeg.exe"),(Find-Tool "ffprobe.exe"),(Find-Tool "remotion.cmd"),
 (Find-Tool "manim.exe"),(Find-Tool "python.exe")
)
$result=[pscustomobject]@{
 OperatingSystem=[Environment]::OSVersion.VersionString
 PowerShellVersion=$PSVersionTable.PSVersion.ToString()
 PowerShellEdition=$PSVersionTable.PSEdition
 Tools=$tools
 Notes=@("Read-only diagnostics: no installation, download or update is performed.","Chrome handles local HTML screenshots; Playwright and downloaded Chromium are not required.","MP4 metadata checks require ffprobe to be installed and available on PATH.")
}
if($Json){$result|ConvertTo-Json -Depth 5}else{
 Write-Host ("OS: {0}" -f $result.OperatingSystem)
 Write-Host ("PowerShell: {0} ({1})" -f $result.PowerShellVersion,$result.PowerShellEdition)
 $tools|Format-Table Name,Available,Path -AutoSize
 foreach($n in $result.Notes){Write-Host ("- {0}" -f $n)}
}
