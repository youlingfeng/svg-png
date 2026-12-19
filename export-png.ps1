# =========================================================
# AI 产物导航 · 批量导出 PNG 脚本（本地维护工具，不参与网页展示）
# 用本机 Chrome / Edge 无头模式，把 resources 里的 HTML 页面截成 2 倍高清 PNG
# 用法：双击同目录的 export-png.bat，或在终端执行：
#   pwsh -NoProfile -File .\export-png.ps1
# 新增资源：在下方 $items 里追加一行即可
# =========================================================
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
if (-not $root) { $root = Split-Path -Parent $MyInvocation.MyCommand.Path }
Set-Location -LiteralPath $root

$browserList = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
)
$browser = $browserList | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
if (-not $browser) { Write-Host '未找到 Chrome / Edge 浏览器，无法导出。'; exit 1 }

# 导出清单：Html = 页面路径（相对本脚本目录）, Png = 输出文件（与页面同目录，便于 GitHub Pages 直接下载）, Width = 设计宽度, Scale = 倍率
$items = @(
  @{ Html = 'resources\hanjia-tifen\index.html'; Png = 'resources\hanjia-tifen\preview.png'; Width = 750; Scale = 2 }
)
$profile = Join-Path $env:TEMP 'ai-artifacts-shot-profile'

foreach ($it in $items) {
  $htmlPath = [System.IO.Path]::GetFullPath((Join-Path $root $it.Html))
  if (-not (Test-Path -LiteralPath $htmlPath)) { Write-Host "跳过（页面不存在）：$htmlPath"; continue }
  $pngPath = [System.IO.Path]::GetFullPath((Join-Path $root $it.Png))
  $fileUrl = ([uri]$htmlPath).AbsoluteUri + '?render=1'
  $w = [int]$it.Width
  $scale = [int]$it.Scale

  # 1) 无头读取海报实际高度（页面导出模式会把高度写进 <html data-poster-h="…">）
  $dom = & $browser '--headless=new' '--disable-gpu' '--no-first-run' "--user-data-dir=$profile" '--virtual-time-budget=6000' '--dump-dom' $fileUrl 2>$null | Out-String
  $m = [regex]::Match($dom, 'data-poster-h="(\d+)"')
  if (-not $m.Success) { Write-Host "导出失败（未读到页面高度）：$htmlPath"; continue }
  $h = [int]$m.Groups[1].Value

  # 2) 按 宽度×高度 截图，输出透明底高清 PNG
  & $browser '--headless=new' '--disable-gpu' '--hide-scrollbars' '--no-first-run' `
    "--user-data-dir=$profile" `
    "--force-device-scale-factor=$scale" `
    "--window-size=$w,$h" `
    '--default-background-color=00000000' `
    '--virtual-time-budget=6000' `
    "--screenshot=$pngPath" `
    $fileUrl 2>$null | Out-Null

  if (Test-Path -LiteralPath $pngPath) {
    $kb = [math]::Round((Get-Item -LiteralPath $pngPath).Length / 1KB, 1)
    Write-Host ("已导出：{0}  ({1}×{2}px, {3} KB)" -f $it.Png, ($w * $scale), ($h * $scale), $kb)
  } else {
    Write-Host "导出失败：$pngPath"
  }
}