$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$scratch = "<VERIFY_WORKDIR>"
$exportDir = Join-Path $scratch "a06_powerpoint_exports"
New-Item -ItemType Directory -Force -Path $exportDir | Out-Null

# Wait cleanly if any old POWERPNT is still closing
Start-Sleep -Milliseconds 1000
$ppt = New-Object -ComObject PowerPoint.Application
$pptVersion = $ppt.Version
$pptBuild = $ppt.Build

$files = @(
  @{ Name = "pptx124"; Path = "<REPO>/materials\Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx"; ExpectedSlides = 124; CheckSlides = @(1, 29, 64, 87, 94, 98, 101, 102, 117, 124) },
  @{ Name = "pptx40";  Path = "<REPO>/materials\Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx";  ExpectedSlides = 40;  CheckSlides = @(1, 11, 21, 29, 31, 32, 33, 37, 40) }
)

$results = @{}

try {
  foreach ($f in $files) {
    # Open ReadOnly=-1, Untitled=0, WithWindow=0 (avoids modal UI focus issues)
    $pres = $ppt.Presentations.Open($f.Path, -1, 0, 0)
    $slideCount = $pres.Slides.Count
    $wPt = [Math]::Round($pres.PageSetup.SlideWidth, 2)
    $hPt = [Math]::Round($pres.PageSetup.SlideHeight, 2)
    $ratio = [Math]::Round($wPt / $hPt, 4)

    $slideChecks = @()
    foreach ($sIdx in $f.CheckSlides) {
      $sld = $pres.Slides.Item($sIdx)
      $noteTxt = ""
      foreach ($sh in $sld.NotesPage.Shapes) {
        try {
          if ($sh.PlaceholderFormat.Type -eq 2) {
            $noteTxt = $sh.TextFrame.TextRange.Text
          }
        } catch {}
      }
      $hlCount = $sld.Hyperlinks.Count
      $outImg = Join-Path $exportDir "$($f.Name)-clean-$sIdx.jpg"
      if ($sIdx -in @(1, 33, 40, 102, 124)) {
        $sld.Export($outImg, "JPG", 1280, 720)
      }
      $slideChecks += @{
        slideIndex = $sIdx
        shapesCount = $sld.Shapes.Count
        hyperlinksCount = $hlCount
        noteChars = $noteTxt.Length
        notePreview = ($noteTxt -replace "\r|\n", " ").Substring(0, [Math]::Min(110, $noteTxt.Length))
      }
    }
    $pres.Close()

    # Now open WITH window to test live SlideShow navigation (Next, Previous, GotoSlide, Exit)
    $ssNav = @{ tested = $false; note = "" }
    try {
      $presWin = $ppt.Presentations.Open($f.Path, -1, 0, -1)
      Start-Sleep -Milliseconds 600
      $presWin.SlideShowSettings.ShowType = 2 # Windowed slideshow
      $ssw = $presWin.SlideShowSettings.Run()
      Start-Sleep -Milliseconds 700
      $pStart = $ssw.View.CurrentShowPosition
      $ssw.View.Next(); Start-Sleep -Milliseconds 300
      $pNext = $ssw.View.CurrentShowPosition
      $ssw.View.Previous(); Start-Sleep -Milliseconds 300
      $pPrev = $ssw.View.CurrentShowPosition
      $ssw.View.GotoSlide($slideCount); Start-Sleep -Milliseconds 300
      $pLast = $ssw.View.CurrentShowPosition
      $ssw.View.Previous(); Start-Sleep -Milliseconds 300
      $pPrevLast = $ssw.View.CurrentShowPosition
      $ssw.View.Exit()
      Start-Sleep -Milliseconds 1200
      $ssNav = @{
        tested = $true
        posStart = $pStart
        posAfterNext = $pNext
        posAfterPrev = $pPrev
        posLast = $pLast
        posPrevFromLast = $pPrevLast
        allNavOk = ($pStart -eq 1 -and $pNext -eq 2 -and $pPrev -eq 1 -and $pLast -eq $slideCount -and $pPrevLast -eq ($slideCount - 1))
      }
      try { $presWin.Close() } catch {}
    } catch {
      $ssNav = @{ tested = $false; note = $_.Exception.Message }
    }

    $results[$f.Name] = @{
      file = (Split-Path $f.Path -Leaf)
      openedOk = $true
      slideCount = $slideCount
      expectedSlides = $f.ExpectedSlides
      slideWidthPt = $wPt
      slideHeightPt = $hPt
      aspectRatio = $ratio
      slideChecks = $slideChecks
      slideShowNav = $ssNav
    }
  }

  $report = @{
    application = "Microsoft PowerPoint"
    version = $pptVersion
    build = $pptBuild
    results = $results
  }
  $jsonPath = Join-Path $scratch "a06_powerpoint_com_report.json"
  $report | ConvertTo-Json -Depth 8 | Set-Content -Path $jsonPath -Encoding UTF8
  $report | ConvertTo-Json -Depth 8
} finally {
  Start-Sleep -Milliseconds 600
  try { $ppt.Quit() } catch {}
  [System.Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) | Out-Null
}
