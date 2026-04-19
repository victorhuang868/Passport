# 将丝带端图里的深绿改为透明（缺口由页面绿卡透出）。需 Windows + System.Drawing。
# 运行：powershell -NoProfile -File scripts/ribbon-ends-green-to-alpha.ps1

Add-Type -AssemblyName System.Drawing

function Test-GreenPixel([int]$r, [int]$g, [int]$b) {
    if ($b -gt 95 -and $b -ge ($g - 20)) { return $false }
    if ($g -lt 42) { return $false }
    if ($r -gt 115) { return $false }
    if ($g -lt ($r + 8)) { return $false }
    if ($g -lt ($b + 5)) { return $false }
    return $true
}

function Convert-RibbonEndPng([string]$path) {
    $img = [System.Drawing.Image]::FromFile($path)
    $bmp = New-Object System.Drawing.Bitmap $img.Width, $img.Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.DrawImage($img, 0, 0)
    $g.Dispose()
    $img.Dispose()

    for ($y = 0; $y -lt $bmp.Height; $y++) {
        for ($x = 0; $x -lt $bmp.Width; $x++) {
            $c = $bmp.GetPixel($x, $y)
            if (Test-GreenPixel $c.R $c.G $c.B) {
                $bmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
            }
        }
    }
    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "OK: $path"
}

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
Convert-RibbonEndPng (Join-Path $root "www\img\ribbon-end-left.png")
Convert-RibbonEndPng (Join-Path $root "www\img\ribbon-end-right.png")
