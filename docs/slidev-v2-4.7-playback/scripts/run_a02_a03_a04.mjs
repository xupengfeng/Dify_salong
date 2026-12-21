import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { launchChrome, createPage, startPlayServer } from './cdp_helper.mjs'

const SLIDEV_DIR = '<REPO>/materials\\slidev-v2'
const SCRATCH = 'C:\\Users\\Xu\\.gemini\\antigravity\\brain\\6360446f-a697-45b7-87d7-01e6a6a33a7b\\scratch'
const STRUCT = JSON.parse(readFileSync(join(SCRATCH, 'a01_structure.json'), 'utf-8'))

const OUT_A02 = join(SCRATCH, 'a02_forward')
const OUT_A03 = join(SCRATCH, 'a03_reverse')
const OUT_A03_ROUTE = join(SCRATCH, 'a03_route')
const OUT_A04 = join(SCRATCH, 'a04_presenter')
for (const d of [OUT_A02, OUT_A03, OUT_A03_ROUTE, OUT_A04]) mkdirSync(d, { recursive: true })

// Build expected 124-state sequence strictly from slides.md structure
const expectedStates = []
for (const s of STRUCT.slides) {
  for (let step = 0; step <= s.clicks; step++) {
    expectedStates.push({
      seq: expectedStates.length + 1,
      page: s.slide,
      pageTag: s.page,
      folio: s.folio,
      title: s.title,
      step,
      maxClicks: s.clicks,
      noteSegment: s.note_segments[step] || '',
      noteFull: s.notes_full,
    })
  }
}
console.log(`Expected states from slides.md: ${expectedStates.length}`)

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex')
}

function parseSlidevUrl(urlStr) {
  const u = new URL(urlStr)
  const isPresenter = u.pathname.startsWith('/presenter/')
  const cleanPath = isPresenter ? u.pathname.replace(/^\/presenter\//, '/') : u.pathname
  const m = cleanPath.match(/^\/(\d+)/)
  const page = m ? Number(m[1]) : 1
  const clicksParam = u.searchParams.get('clicks')
  const step = clicksParam !== null ? Number(clicksParam) : 0
  return { isPresenter, page, step, pathname: u.pathname, search: u.search }
}

async function waitStable(page, delayMs = 200) {
  await new Promise(r => setTimeout(r, delayMs))
  await page.eval(`new Promise(resolve => {
    const done = setTimeout(() => resolve(true), 1200)
    const imgs = Array.from(document.querySelectorAll('img'))
    Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = img.onerror = r; setTimeout(r, 600) })))
      .then(() => { clearTimeout(done); setTimeout(() => resolve(true), 40) })
  })`)
}

async function readActiveProjectionState(page) {
  return await page.eval(`(() => {
    const all = Array.from(document.querySelectorAll('[data-slidev-no]'))
    const active = all.find(el => getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0)
    if (!active) return { error: 'no_active_slide', href: location.href }
    const no = Number(active.getAttribute('data-slidev-no'))
    const folio = active.querySelector('.lecture-no')?.textContent?.trim() || null
    const h1 = active.querySelector('h1')?.textContent?.trim() || null
    const scope = active.querySelector('.scope')?.textContent?.trim() || null
    // Collect visible text from HTML + SVG text (excluding style/script/title/desc)
    const parts = []
    const walker = document.createTreeWalker(active, NodeFilter.SHOW_TEXT)
    let node
    while ((node = walker.nextNode())) {
      const parent = node.parentElement
      if (!parent) continue
      const tag = parent.tagName.toLowerCase()
      if (tag === 'style' || tag === 'script' || tag === 'title' || tag === 'desc') continue
      const cs = getComputedStyle(parent)
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue
      const t = node.textContent.trim().replace(/\\s+/g, ' ')
      if (t) parts.push(t)
    }
    const visibleText = parts.join(' | ')
    const brokenImgs = Array.from(active.querySelectorAll('img')).filter(img => !img.complete || img.naturalWidth === 0).map(img => img.getAttribute('src'))
    const svgImgCount = active.querySelectorAll('svg image').length
    const htmlImgCount = active.querySelectorAll('img').length
    return {
      href: location.href,
      domNo: no,
      folio,
      h1,
      scope,
      visibleText,
      visibleTextHash: visibleText.length,
      brokenImgs,
      svgImgCount,
      htmlImgCount,
    }
  })()`)
}

const srv = await startPlayServer(SLIDEV_DIR)
const chrome = await launchChrome({ headless: true })

try {
  // =========================================================================
  // A02: CONTINUOUS FORWARD PLAYBACK (P01/step0 -> P40/step0, 123 transitions)
  // =========================================================================
  console.log('=== Starting A02: Continuous Forward Playback ===')
  const page = await createPage(chrome.client, { width: 1280, height: 720 })
  await page.navigate(`${srv.baseUrl}/1`, 1400)
  await waitStable(page, 350)

  // Boundary check at P01/step0: ArrowLeft must keep us at P01/step0
  await page.pressKey('ArrowLeft', 'ArrowLeft', 37)
  await waitStable(page, 250)
  const p01LeftBoundary = parseSlidevUrl(await page.eval('location.href'))

  const a02Ledger = []
  const forwardMap = new Map() // key "Pxx-step" -> state info
  let prevErrCount = 0
  let prevBadRespCount = 0
  let prevNetFailCount = 0
  let prevImgSha = null
  let prevVisibleText = null

  for (let i = 0; i < expectedStates.length; i++) {
    const exp = expectedStates[i]
    let keyAction = 'INIT'
    let transitionType = 'init'
    if (i > 0) {
      const prevExp = expectedStates[i - 1]
      keyAction = 'ArrowRight'
      transitionType = exp.page === prevExp.page ? 'in_page_click' : 'cross_page'
      await page.pressKey('ArrowRight', 'ArrowRight', 39)
      await waitStable(page, transitionType === 'cross_page' ? 220 : 150)
    }

    const dom = await readActiveProjectionState(page)
    const parsed = parseSlidevUrl(dom.href)
    const imgName = `p${String(exp.page).padStart(2, '0')}-${exp.step}.jpg`
    const buf = await page.screenshot(join(OUT_A02, imgName), { format: 'jpeg', quality: 92 })
    const imgSha = sha256(buf)

    const newErrors = page.errors.slice(prevErrCount)
    const newBadResp = page.badResponses.slice(prevBadRespCount)
    const newNetFails = page.netFails.slice(prevNetFailCount).filter(f => !f.canceled)
    prevErrCount = page.errors.length
    prevBadRespCount = page.badResponses.length
    prevNetFailCount = page.netFails.length

    const pageOk = parsed.page === exp.page && dom.domNo === exp.page
    const stepOk = parsed.step === exp.step
    const imgChanged = prevImgSha === null ? null : (imgSha !== prevImgSha)
    const textChanged = prevVisibleText === null ? null : (dom.visibleText !== prevVisibleText)

    const entry = {
      seq: exp.seq,
      expectedPage: exp.pageTag,
      expectedStep: exp.step,
      keyAction,
      transitionType,
      actualUrl: dom.href,
      actualPage: `P${String(parsed.page).padStart(2, '0')}`,
      actualDomPage: `P${String(dom.domNo).padStart(2, '0')}`,
      actualStep: parsed.step,
      folio: dom.folio,
      h1: dom.h1,
      pageOk,
      stepOk,
      imgChanged,
      textChanged,
      brokenImgs: dom.brokenImgs,
      consoleErrors: newErrors,
      badResponses: newBadResp,
      netFails: newNetFails,
      imgFile: imgName,
      imgSha256: imgSha,
      visibleTextSnippet: dom.visibleText.slice(0, 220),
      visibleTextSha256: sha256(Buffer.from(dom.visibleText, 'utf-8')),
    }
    a02Ledger.push(entry)
    forwardMap.set(`${exp.pageTag}-${exp.step}`, { entry, visibleText: dom.visibleText })
    prevImgSha = imgSha
    prevVisibleText = dom.visibleText

    if (!pageOk || !stepOk || newErrors.length || newBadResp.length || dom.brokenImgs.length) {
      console.log('A02 ANOMALY at', exp.pageTag, exp.step, JSON.stringify({ pageOk, stepOk, newErrors, newBadResp, brokenImgs: dom.brokenImgs }))
    }
  }

  // Boundary check at P40/step0: ArrowRight must keep us at P40/step0
  await page.pressKey('ArrowRight', 'ArrowRight', 39)
  await waitStable(page, 250)
  const p40RightBoundary = parseSlidevUrl(await page.eval('location.href'))

  console.log(`A02 complete: ${a02Ledger.length} states, pageOk=${a02Ledger.filter(e => e.pageOk).length}/${a02Ledger.length}, stepOk=${a02Ledger.filter(e => e.stepOk).length}/${a02Ledger.length}, imgChangedTrue=${a02Ledger.filter(e => e.imgChanged === true).length}/123`)
  writeFileSync(join(SCRATCH, 'a02_ledger.json'), JSON.stringify({
    meta: { p01LeftBoundary, p40RightBoundary, consoleErrorsTotal: page.errors.length, badResponsesTotal: page.badResponses.length },
    states: a02Ledger,
  }, null, 2), 'utf-8')

  // =========================================================================
  // A03: CONTINUOUS REVERSE PLAYBACK (P40/step0 -> P01/step0, 123 transitions)
  // =========================================================================
  console.log('=== Starting A03: Continuous Reverse Playback ===')
  const a03Ledger = []
  for (let i = expectedStates.length - 1; i >= 0; i--) {
    const exp = expectedStates[i]
    let keyAction = 'START_AT_P40'
    let transitionType = 'start_reverse'
    if (i < expectedStates.length - 1) {
      const prevExp = expectedStates[i + 1]
      keyAction = 'ArrowLeft'
      transitionType = exp.page === prevExp.page ? 'in_page_retreat' : 'cross_page_retreat_to_last_step'
      await page.pressKey('ArrowLeft', 'ArrowLeft', 37)
      await waitStable(page, transitionType === 'cross_page_retreat_to_last_step' ? 220 : 150)
    }

    const dom = await readActiveProjectionState(page)
    const parsed = parseSlidevUrl(dom.href)
    const imgName = `p${String(exp.page).padStart(2, '0')}-${exp.step}.jpg`
    const buf = await page.screenshot(join(OUT_A03, imgName), { format: 'jpeg', quality: 92 })
    const imgSha = sha256(buf)

    const fwd = forwardMap.get(`${exp.pageTag}-${exp.step}`)
    const textExactMatch = fwd.visibleText === dom.visibleText
    const pageOk = parsed.page === exp.page && dom.domNo === exp.page
    const stepOk = parsed.step === exp.step

    const entry = {
      reverseOrder: expectedStates.length - i,
      expectedPage: exp.pageTag,
      expectedStep: exp.step,
      keyAction,
      transitionType,
      actualUrl: dom.href,
      actualPage: `P${String(parsed.page).padStart(2, '0')}`,
      actualStep: parsed.step,
      pageOk,
      stepOk,
      textExactMatch,
      imgShaMatchExact: fwd.entry.imgSha256 === imgSha,
      imgFile: imgName,
      imgSha256: imgSha,
      brokenImgs: dom.brokenImgs,
    }
    a03Ledger.push(entry)
    if (!pageOk || !stepOk || !textExactMatch) {
      console.log('A03 ANOMALY at', exp.pageTag, exp.step, JSON.stringify({ pageOk, stepOk, textExactMatch }))
    }
  }
  console.log(`A03 reverse complete: ${a03Ledger.length} states, pageOk=${a03Ledger.filter(e => e.pageOk).length}/${a03Ledger.length}, stepOk=${a03Ledger.filter(e => e.stepOk).length}/${a03Ledger.length}, textExactMatch=${a03Ledger.filter(e => e.textExactMatch).length}/${a03Ledger.length}`)

  // A03 Part 2: Repeated forward/back toggling + P40 focus clearing
  console.log('=== Starting A03: Repeated Toggle & Focus Clearing ===')
  const togglePages = [4, 8, 14, 21, 23, 24, 31, 32, 33, 38]
  const toggleResults = []
  for (const pNum of togglePages) {
    await page.navigate(`${srv.baseUrl}/${pNum}`, 700)
    await waitStable(page, 250)
    const s0a = await readActiveProjectionState(page)
    await page.pressKey('ArrowRight', 'ArrowRight', 39)
    await waitStable(page, 250)
    const s1a = await readActiveProjectionState(page)
    await page.pressKey('ArrowLeft', 'ArrowLeft', 37)
    await waitStable(page, 250)
    const s0b = await readActiveProjectionState(page)
    await page.pressKey('ArrowRight', 'ArrowRight', 39)
    await waitStable(page, 250)
    const s1b = await readActiveProjectionState(page)
    toggleResults.push({
      page: `P${String(pNum).padStart(2, '0')}`,
      s0RestoredExact: s0a.visibleText === s0b.visibleText && parseSlidevUrl(s0b.href).step === 0,
      s1RepeatableExact: s1a.visibleText === s1b.visibleText && parseSlidevUrl(s1b.href).step === 1,
      s0Href: s0b.href,
      s1Href: s1b.href,
    })
  }

  // P40 focus clearing test
  await page.navigate(`${srv.baseUrl}/40`, 800)
  await waitStable(page, 250)
  const p40FocusCheck = await page.eval(`(() => {
    const a = document.querySelector('[data-slidev-no="40"] a[href^="/practicum/"]')
    if (!a) return { error: 'link_not_found' }
    a.focus()
    const beforeTag = document.activeElement?.tagName
    // Simulate blur handler triggered on click (without navigating away)
    a.addEventListener('click', e => e.preventDefault(), { once: true })
    a.click()
    const afterTag = document.activeElement?.tagName
    return { beforeTag, afterTag, href: location.href }
  })()`)
  await page.pressKey('ArrowLeft', 'ArrowLeft', 37)
  await waitStable(page, 300)
  const p40RetreatAfterFocus = parseSlidevUrl(await page.eval('location.href'))

  // A03 Part 3: Chapter Direct Routing, Refresh & Mid-Click State Recovery Matrix
  console.log('=== Starting A03: Routing & Reload Matrix ===')
  const routeTargets = [
    { label: 'Ch1_P01', path: '/1', expPage: 1, expStep: 0 },
    { label: 'Ch2_P08', path: '/8', expPage: 8, expStep: 0 },
    { label: 'Ch3_P22', path: '/22', expPage: 22, expStep: 0 },
    { label: 'Ch4_P25', path: '/25', expPage: 25, expStep: 0 },
    { label: 'Ch5_P36', path: '/36', expPage: 36, expStep: 0 },
    { label: 'Res_P40', path: '/40', expPage: 40, expStep: 0 },
    { label: 'Mid_P21_s4', path: '/21?clicks=4', expPage: 21, expStep: 4 },
    { label: 'Mid_P31_s3', path: '/31?clicks=3', expPage: 31, expStep: 3 },
    { label: 'Mid_P33_s1', path: '/33?clicks=1', expPage: 33, expStep: 1 },
  ]
  const routeMatrix = []
  for (const rt of routeTargets) {
    await page.navigate(`${srv.baseUrl}${rt.path}`, 900)
    await waitStable(page, 300)
    const beforeReloadDom = await readActiveProjectionState(page)
    const beforeParsed = parseSlidevUrl(beforeReloadDom.href)
    await page.screenshot(join(OUT_A03_ROUTE, `${rt.label}-direct.jpg`), { format: 'jpeg', quality: 90 })

    // Reload page
    await chrome.client.send('Page.reload', { ignoreCache: false }, page.sessionId)
    await new Promise(r => setTimeout(r, 1100))
    await waitStable(page, 300)
    const afterReloadDom = await readActiveProjectionState(page)
    const afterParsed = parseSlidevUrl(afterReloadDom.href)
    await page.screenshot(join(OUT_A03_ROUTE, `${rt.label}-reloaded.jpg`), { format: 'jpeg', quality: 90 })

    // If direct/reloaded didn't preserve clicks on mid-click URL, test keyboard recovery
    let recoveryNote = 'direct_and_reload_exact'
    if (rt.expStep > 0 && (beforeParsed.step !== rt.expStep || afterParsed.step !== rt.expStep)) {
      const stepsNeeded = rt.expStep - afterParsed.step
      for (let k = 0; k < stepsNeeded; k++) {
        await page.pressKey('ArrowRight', 'ArrowRight', 39)
        await waitStable(page, 220)
      }
      const recovered = parseSlidevUrl(await page.eval('location.href'))
      recoveryNote = `route_reset_to_step_${afterParsed.step}_recovered_by_${stepsNeeded}_ArrowRight_to_step_${recovered.step}`
    }

    routeMatrix.push({
      label: rt.label,
      requestedPath: rt.path,
      expPage: rt.expPage,
      expStep: rt.expStep,
      directUrl: beforeReloadDom.href,
      directPage: beforeParsed.page,
      directDomPage: beforeReloadDom.domNo,
      directStep: beforeParsed.step,
      directMatchesExpectedText: forwardMap.get(`P${String(rt.expPage).padStart(2, '0')}-${beforeParsed.step}`)?.visibleText === beforeReloadDom.visibleText,
      reloadedUrl: afterReloadDom.href,
      reloadedPage: afterParsed.page,
      reloadedDomPage: afterReloadDom.domNo,
      reloadedStep: afterParsed.step,
      reloadedMatchesExpectedText: forwardMap.get(`P${String(rt.expPage).padStart(2, '0')}-${afterParsed.step}`)?.visibleText === afterReloadDom.visibleText,
      recoveryNote,
    })
  }
  writeFileSync(join(SCRATCH, 'a03_ledger.json'), JSON.stringify({ reverse: a03Ledger, toggleResults, p40FocusCheck, p40RetreatAfterFocus, routeMatrix }, null, 2), 'utf-8')
  console.log('A03 ledger saved.')

  // =========================================================================
  // A04: DUAL-WINDOW PROJECTION (/1) + PRESENTER (/presenter/1) SYNC & 40-PAGE NOTES
  // =========================================================================
  console.log('=== Starting A04: Dual-Window Projection & Presenter Sync ===')
  const proj = await createPage(chrome.client, { width: 1280, height: 720 })
  const pres = await createPage(chrome.client, { width: 1440, height: 900 })
  await proj.navigate(`${srv.baseUrl}/1`, 1400)
  await pres.navigate(`${srv.baseUrl}/presenter/1`, 1400)
  await waitStable(proj, 350)
  await waitStable(pres, 350)

  const readPresenterState = async () => {
    return await pres.eval(`(() => {
      const noteEl = document.querySelector('.slidev-note')
      const mainEl = document.querySelector('.grid-section.main')
      const nextEl = document.querySelector('.grid-section.next')
      return {
        href: location.href,
        noteText: noteEl ? noteEl.innerText.trim() : '',
        mainText: mainEl ? mainEl.innerText.trim().slice(0, 180) : '',
        nextText: nextEl ? nextEl.innerText.trim().slice(0, 180) : '',
        hasMain: !!mainEl,
        hasNext: !!nextEl,
        hasNote: !!noteEl,
      }
    })()`)
  }

  // Test 1: Bidirectional keyboard sync & cross-page sync
  const syncOps = []
  const recordSyncOp = async (opName, driver, fn) => {
    await fn()
    await new Promise(r => setTimeout(r, 600))
    await waitStable(proj, 200)
    const pUrl = parseSlidevUrl(await proj.eval('location.href'))
    const rUrl = parseSlidevUrl(await pres.eval('location.href'))
    const pDom = await readActiveProjectionState(proj)
    const rState = await readPresenterState()
    syncOps.push({
      opName,
      driver,
      projPage: pUrl.page,
      projStep: pUrl.step,
      presPage: rUrl.page,
      presStep: rUrl.step,
      inSync: pUrl.page === rUrl.page && pUrl.step === rUrl.step && pDom.domNo === rUrl.page,
      projUrl: pDom.href,
      presUrl: rState.href,
    })
  }

  await recordSyncOp('Initial_P01', 'init', async () => {})
  await recordSyncOp('Presenter_ArrowRight_to_P02_s0', 'presenter', async () => pres.pressKey('ArrowRight', 'ArrowRight', 39))
  await recordSyncOp('Presenter_ArrowRight_to_P02_s1', 'presenter', async () => pres.pressKey('ArrowRight', 'ArrowRight', 39))
  await recordSyncOp('Projection_ArrowRight_to_P02_s2', 'projection', async () => proj.pressKey('ArrowRight', 'ArrowRight', 39))
  await recordSyncOp('Projection_ArrowLeft_to_P02_s1', 'projection', async () => proj.pressKey('ArrowLeft', 'ArrowLeft', 37))
  await recordSyncOp('Presenter_ArrowLeft_to_P02_s0', 'presenter', async () => pres.pressKey('ArrowLeft', 'ArrowLeft', 37))
  await recordSyncOp('Presenter_ArrowLeft_to_P01_s0', 'presenter', async () => pres.pressKey('ArrowLeft', 'ArrowLeft', 37))

  // Test 2: Full 40-page notes mapping, projection non-leakage, chapter sync, and 16 paired screenshots!
  const capturePages = new Set([1, 4, 8, 16, 21, 23, 24, 29, 31, 32, 33, 36, 37, 38, 40])
  const a04Pages = []
  for (const s of STRUCT.slides) {
    const pNum = s.slide
    await pres.navigate(`${srv.baseUrl}/presenter/${pNum}`, 650)
    await new Promise(r => setTimeout(r, 450))
    await waitStable(proj, 200)
    await waitStable(pres, 200)

    const pDom = await readActiveProjectionState(proj)
    const pUrl = parseSlidevUrl(pDom.href)
    const rState = await readPresenterState()
    const rUrl = parseSlidevUrl(rState.href)

    // Normalize whitespace/markdown markers from expected note to verify inclusion in presenter DOM
    const cleanExpected = s.notes_full
      .replace(/\[click\]/g, '')
      .replace(/\*\*/g, '')
      .replace(/`/g, '')
      .replace(/\s+/g, '')
    const cleanActualNote = rState.noteText.replace(/\s+/g, '')
    // Check first 18 chars and last 18 chars of expected notes appear in presenter note
    const headProbe = cleanExpected.slice(0, Math.min(20, cleanExpected.length))
    const tailProbe = cleanExpected.slice(Math.max(0, cleanExpected.length - 20))
    const noteMatched = cleanActualNote.includes(headProbe) && cleanActualNote.includes(tailProbe)

    // Verify speaker notes do NOT leak to projection!
    // Extract a distinctive phrase from the first line (e.g., **Pxx · ...** or time budget / speaker instruction)
    const cleanProjText = pDom.visibleText.replace(/\s+/g, '')
    const noteFirstLineClean = (s.notes_full.split('\n')[0] || '').replace(/\*\*/g, '').replace(/\s+/g, '')
    const noteLeakedToProj = noteFirstLineClean.length >= 6 && cleanProjText.includes(noteFirstLineClean)

    // For capturePages with clicks > 0, also step to final click and capture paired screenshots!
    let pairedShotStep = 0
    if (capturePages.has(pNum)) {
      if (s.clicks > 0) {
        // Advance to final click via presenter ArrowRight to test synchronized click reveal too
        for (let c = 0; c < s.clicks; c++) {
          await pres.pressKey('ArrowRight', 'ArrowRight', 39)
          await new Promise(r => setTimeout(r, 280))
        }
        await waitStable(proj, 200)
        await waitStable(pres, 200)
        pairedShotStep = s.clicks
      }
      const pUrlAfter = parseSlidevUrl(await proj.eval('location.href'))
      const rUrlAfter = parseSlidevUrl(await pres.eval('location.href'))
      const tag = `p${String(pNum).padStart(2, '0')}-${pairedShotStep}`
      await proj.screenshot(join(OUT_A04, `${tag}-projection.jpg`), { format: 'jpeg', quality: 90 })
      await pres.screenshot(join(OUT_A04, `${tag}-presenter.jpg`), { format: 'jpeg', quality: 90 })
      a04Pages.push({
        page: s.page,
        syncedOnNav: pUrl.page === pNum && rUrl.page === pNum && pDom.domNo === pNum,
        syncedAtFinalStep: pUrlAfter.page === pNum && pUrlAfter.step === pairedShotStep && rUrlAfter.page === pNum && rUrlAfter.step === pairedShotStep,
        noteMatched,
        noteLeakedToProj,
        hasMainPreview: rState.hasMain,
        hasNextPreview: rState.hasNext,
        pairedShot: `${tag}-projection.jpg / ${tag}-presenter.jpg`,
      })
    } else {
      a04Pages.push({
        page: s.page,
        syncedOnNav: pUrl.page === pNum && rUrl.page === pNum && pDom.domNo === pNum,
        syncedAtFinalStep: null,
        noteMatched,
        noteLeakedToProj,
        hasMainPreview: rState.hasMain,
        hasNextPreview: rState.hasNext,
        pairedShot: null,
      })
    }
  }

  // Test 3: On P40, verify clicking external/download link does NOT change playback state in Projection or Presenter!
  await pres.navigate(`${srv.baseUrl}/presenter/40`, 700)
  await new Promise(r => setTimeout(r, 400))
  const p40LinkClickTest = await proj.eval(`(() => {
    const ext = document.querySelector('[data-slidev-no="40"] a[target="_blank"]')
    const dl = document.querySelector('[data-slidev-no="40"] a[download]')
    if (!ext || !dl) return { error: 'links_missing' }
    // Prevent real popup/download side-effect here (real download tested in A06), verify click.stop + blur + state invariance
    ext.addEventListener('click', e => e.preventDefault(), { once: true })
    dl.addEventListener('click', e => e.preventDefault(), { once: true })
    ext.click()
    const activeAfterExt = document.activeElement?.tagName
    dl.click()
    const activeAfterDl = document.activeElement?.tagName
    return { activeAfterExt, activeAfterDl, projHref: location.href }
  })()`)
  await new Promise(r => setTimeout(r, 400))
  const p40LinkPostSync = {
    proj: parseSlidevUrl(await proj.eval('location.href')),
    pres: parseSlidevUrl(await pres.eval('location.href')),
    ...p40LinkClickTest,
  }

  const summary = {
    buildInputSha: '725541dfd388992a9b5adb9e9983ea6ee5a1497f',
    a02: {
      totalStates: a02Ledger.length,
      inPageTransitions: a02Ledger.filter(e => e.transitionType === 'in_page_click').length,
      crossPageTransitions: a02Ledger.filter(e => e.transitionType === 'cross_page').length,
      totalValidTransitions: a02Ledger.length - 1,
      pageOkCount: a02Ledger.filter(e => e.pageOk).length,
      stepOkCount: a02Ledger.filter(e => e.stepOk).length,
      imgChangedCount: a02Ledger.filter(e => e.imgChanged === true).length,
      consoleErrorsTotal: page.errors.length,
      badResponsesTotal: page.badResponses.length,
      brokenImgsTotal: a02Ledger.reduce((acc, e) => acc + e.brokenImgs.length, 0),
      p01LeftBoundary,
      p40RightBoundary,
    },
    a03: {
      totalStates: a03Ledger.length,
      totalReverseTransitions: a03Ledger.length - 1,
      inPageRetreats: a03Ledger.filter(e => e.transitionType === 'in_page_retreat').length,
      crossPageRetreats: a03Ledger.filter(e => e.transitionType === 'cross_page_retreat_to_last_step').length,
      pageOkCount: a03Ledger.filter(e => e.pageOk).length,
      stepOkCount: a03Ledger.filter(e => e.stepOk).length,
      textExactMatchCount: a03Ledger.filter(e => e.textExactMatch).length,
      imgExactShaMatchCount: a03Ledger.filter(e => e.imgShaMatchExact).length,
      toggleResults,
      p40FocusCheck,
      p40RetreatAfterFocus,
      routeMatrix,
    },
    a04: {
      syncOps,
      totalPagesChecked: a04Pages.length,
      syncedOnNavCount: a04Pages.filter(p => p.syncedOnNav).length,
      noteMatchedCount: a04Pages.filter(p => p.noteMatched).length,
      noteLeakedCount: a04Pages.filter(p => p.noteLeakedToProj).length,
      finalStepCheckedCount: a04Pages.filter(p => p.syncedAtFinalStep !== null).length,
      finalStepSyncedCount: a04Pages.filter(p => p.syncedAtFinalStep === true).length,
      projErrors: proj.errors,
      presErrors: pres.errors,
      projBadResponses: proj.badResponses,
      presBadResponses: pres.badResponses,
      p40LinkPostSync,
    },
  }

  writeFileSync(join(SCRATCH, 'a02_ledger.json'), JSON.stringify(a02Ledger, null, 2), 'utf-8')
  writeFileSync(join(SCRATCH, 'a03_ledger.json'), JSON.stringify({ reverse: a03Ledger, toggleResults, p40FocusCheck, p40RetreatAfterFocus, routeMatrix }, null, 2), 'utf-8')
  writeFileSync(join(SCRATCH, 'a04_ledger.json'), JSON.stringify({ syncOps, pages: a04Pages, p40LinkPostSync, projErrors: proj.errors, presErrors: pres.errors }, null, 2), 'utf-8')
  writeFileSync(join(SCRATCH, 'a02_a03_a04_summary.json'), JSON.stringify(summary, null, 2), 'utf-8')
  console.log('=== SUMMARY ===')
  console.log(JSON.stringify(summary, null, 2))
} finally {
  await chrome.shutdown()
  srv.proc.kill()
}
