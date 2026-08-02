
Add-Type -AssemblyName System.Drawing

$dir = 'c:/Users/araza/Downloads/JOB/DOM Manipulation/Interactive-ToDo/assets'
$outPath = Join-Path $dir 'screenshot.png'

$bmp = New-Object System.Drawing.Bitmap(800, 500)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias


$rect = New-Object System.Drawing.Rectangle(0, 0, 800, 500)
$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(255, 15, 12, 41),
    [System.Drawing.Color]::FromArgb(255, 56, 189, 248),
    45.0
)
$g.FillRectangle($brush, $rect)


$cardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(60, 255, 255, 255))
$g.FillRectangle($cardBrush, 120, 80, 560, 340)

$font = New-Object System.Drawing.Font('Arial', 30, [System.Drawing.FontStyle]::Bold)
$smallFont = New-Object System.Drawing.Font('Arial', 14)
$g.DrawString('Interactive To-Do List', $font, [System.Drawing.Brushes]::White, 180, 200)
$g.DrawString('Placeholder Screenshot', $smallFont, [System.Drawing.Brushes]::White, 310, 260)

$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$bmp.Dispose()
$brush.Dispose()
$cardBrush.Dispose()

Write-Output "Created $outPath"

