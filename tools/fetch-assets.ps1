# Download the alpha webm action clips and doc images into this repo.
# Usage: npm run fetch:assets

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$assets = Join-Path $root 'assets'
$screens = Join-Path $root 'docs\screens'
New-Item -ItemType Directory -Path $assets, $screens -Force | Out-Null

$files = @(
  @{ name = 'idle.webm';  url = 'https://aka.doubaocdn.com/s/Cd5HHLxh1L';  dir = $assets },
  @{ name = 'walk.webm';  url = 'https://aka.doubaocdn.com/s/TmONscY15z';  dir = $assets },
  @{ name = 'face.webm';  url = 'https://aka.doubaocdn.com/s/6qJkBSVsvi';  dir = $assets },
  @{ name = 'crawl.webm'; url = 'https://aka.doubaocdn.com/s/ZmdnCtHAdx';  dir = $assets },
  @{ name = 'side.webm';  url = 'https://aka.doubaocdn.com/s/kGt4Kk46xH';  dir = $assets },
  @{ name = 'eat.webm';   url = 'https://aka.doubaocdn.com/s/uzEU5UrBo5';  dir = $assets },
  @{ name = '01-idle.png';  url = 'https://aka.doubaocdn.com/s/ayboBZU5Kb'; dir = $screens },
  @{ name = '02-walk.png';  url = 'https://aka.doubaocdn.com/s/vhRSkpangy'; dir = $screens },
  @{ name = '03-face.png';  url = 'https://aka.doubaocdn.com/s/YYkf56Dwfs'; dir = $screens },
  @{ name = '04-eat.png';   url = 'https://aka.doubaocdn.com/s/y5CdplljB0'; dir = $screens },
  @{ name = '05-crawl.png'; url = 'https://aka.doubaocdn.com/s/prgUkXNuIU'; dir = $screens },
  @{ name = '06-side.png';  url = 'https://aka.doubaocdn.com/s/1W2xH48I9U'; dir = $screens }
)

foreach ($f in $files) {
  $dest = Join-Path $f.dir $f.name
  Write-Host "download $($f.name)"
  Invoke-WebRequest -Uri $f.url -OutFile $dest -UseBasicParsing
}

Write-Host 'done. clips in assets/, screenshots in docs/screens/'
