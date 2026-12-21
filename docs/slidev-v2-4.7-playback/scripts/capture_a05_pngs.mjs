import { mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { launchChrome, createPage, startPlayServer } from './cdp_helper.mjs'

const SLIDEV_DIR = '<REPO>/materials\\slidev-v2'
const MATERIALS_DIR = '<REPO>/materials'
const SCRATCH = 'C:\\Users\\Xu\\.gemini\\antigravity\\brain\\6360446f-a697-45b7-87d7-01e6a6a33a7b\\scratch'
const PNG_DIR = join(SCRATCH, 'a05_png_1920x1080')
mkdirSync(PNG_DIR, { recursive: true })

const BUILD_SHA = '725541dfd388992a9b5adb9e9983ea6ee5a1497f'
const STRUCT = JSON.parse(readFileSync(join(SCRATCH, 'a01_structure.json'), 'utf-8'))

const req = createRequire(join(SLIDEV_DIR, 'package.json'))
const PptxGenJS = req('pptxgenjs')
const pptxPkg = JSON.parse(readFileSync(join(SLIDEV_DIR, 'node_modules', 'pptxgenjs', 'package.json'), 'utf-8'))
console.log('Using locked pptxgenjs version:', pptxPkg.version)

// Build 124-state list from slides.md
const states124 = []
for (const s of STRUCT.slides) {
  for (let step = 0; step <= s.clicks; step++) {
    states124.push({
      seq: states124.length + 1,
      page: s.slide,
      pageTag: s.page,
      title: s.title || (s.slide === 1 ? 'Dify 与大模型应用开发' : s.page),
      step,
      maxClicks: s.clicks,
      noteSegments: s.note_segments,
      noteFull: s.notes_full,
    })
  }
}

function parseSlidevUrl(urlStr) {
  const u = new URL(urlStr)
  const m = u.pathname.match(/^\/(\d+)/)
  const page = m ? Number(m[1]) : 1
  const clicksParam = u.searchParams.get('clicks')
  const step = clicksParam !== null ? Number(clicksParam) : 0
  return { page, step }
}

async function waitStable(page, delayMs = 180) {
  await new Promise(r => setTimeout(r, delayMs))
  await page.eval(`new Promise(resolve => {
    const done = setTimeout(() => resolve(true), 1200)
    const imgs = Array.from(document.querySelectorAll('img'))
    Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = img.onerror = r; setTimeout(r, 600) })))
      .then(() => { clearTimeout(done); setTimeout(() => resolve(true), 40) })
  })`)
}

// Step 1: Capture all 124 states at 1920x1080 lossless PNG via continuous ArrowRight playback
const srv = await startPlayServer(SLIDEV_DIR)
const chrome = await launchChrome({ headless: true })
let p40Links = []

try {
  console.log('=== Capturing 124 lossless 1920x1080 PNGs from 725541d build ===')
  const page = await createPage(chrome.client, { width: 1280, height: 720, scale: 1.5 })
  await page.navigate(`${srv.baseUrl}/1`, 1300)
  await waitStable(page, 300)

  for (let i = 0; i < states124.length; i++) {
    const st = states124[i]
    if (i > 0) {
      const prev = states124[i - 1]
      const cross = st.page !== prev.page
      await page.pressKey('ArrowRight', 'ArrowRight', 39)
      await waitStable(page, cross ? 220 : 150)
    }
    const cur = parseSlidevUrl(await page.eval('location.href'))
    if (cur.page !== st.page || cur.step !== st.step) {
      throw new Error(`State mismatch at seq ${st.seq}: expected ${st.pageTag}-${st.step}, got P${cur.page}-${cur.step}`)
    }
    const pngName = `p${String(st.page).padStart(2, '0')}-${st.step}.png`
    const pngPath = join(PNG_DIR, pngName)
    await page.screenshot(pngPath, { format: 'png' })
    st.pngName = pngName
    st.pngPath = pngPath

    // On P40, collect exact bounding boxes of all 18 external/repo links in 1280x720 coords
    if (st.page === 40) {
      p40Links = await page.eval(`(() => {
        const active = document.querySelector('[data-slidev-no="40"]')
        if (!active) return []
        const rootRect = active.getBoundingClientRect()
        return Array.from(active.querySelectorAll('a[target="_blank"]')).map(a => {
          const r = a.getBoundingClientRect()
          return {
            text: a.textContent.trim(),
            href: a.getAttribute('href'),
            x: (r.left - rootRect.left) / rootRect.width,
            y: (r.top - rootRect.top) / rootRect.height,
            w: r.width / rootRect.width,
            h: r.height / rootRect.height,
          }
        })
      })()`)
    }
  }
  console.log(`Captured 124/124 lossless PNGs. P40 online links measured: ${p40Links.length}`)
} finally {
  await chrome.shutdown()
  srv.proc.kill()
}

// Save capture manifest & P40 links so Python can losslessly optimize PNGs (zero quality loss) and then build PPTX!
writeFileSync(join(SCRATCH, 'a05_png_manifest.json'), JSON.stringify({
  buildSha: BUILD_SHA,
  pptxgenjsVersion: pptxPkg.version,
  p40Links,
  states124: states124.map(s => ({
    seq: s.seq,
    page: s.page,
    pageTag: s.pageTag,
    title: s.title,
    step: s.step,
    maxClicks: s.maxClicks,
    pngName: s.pngName,
    pngPath: s.pngPath,
    noteSegments: s.noteSegments,
    noteFull: s.noteFull,
  })),
}, null, 2), 'utf-8')
console.log('Saved a05_png_manifest.json')
