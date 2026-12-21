import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { launchChrome, createPage, startPlayServer } from './cdp_helper.mjs'

const SLIDEV_DIR = '<REPO>/materials\\slidev-v2'
const SCRATCH = 'C:\\Users\\Xu\\.gemini\\antigravity\\brain\\6360446f-a697-45b7-87d7-01e6a6a33a7b\\scratch'
const STRUCT = JSON.parse(readFileSync(join(SCRATCH, 'a01_structure.json'), 'utf-8'))

function parseSlidevUrl(urlStr) {
  const u = new URL(urlStr)
  const isPresenter = u.pathname.startsWith('/presenter/')
  const cleanPath = isPresenter ? u.pathname.replace(/^\/presenter\//, '/') : u.pathname
  const m = cleanPath.match(/^\/(\d+)/)
  const page = m ? Number(m[1]) : 1
  const clicksParam = u.searchParams.get('clicks')
  const step = clicksParam !== null ? Number(clicksParam) : 0
  return { isPresenter, page, step }
}

const srv = await startPlayServer(SLIDEV_DIR)
const chrome = await launchChrome({ headless: true })
try {
  const proj = await createPage(chrome.client, { width: 1280, height: 720 })
  const pres = await createPage(chrome.client, { width: 1440, height: 900 })
  await proj.navigate(`${srv.baseUrl}/1`, 1000)
  await pres.navigate(`${srv.baseUrl}/presenter/1`, 1000)

  const readActiveDomNo = async () => {
    await proj.bringToFront()
    await new Promise(r => setTimeout(r, 80))
    return await proj.eval(`(() => {
      const el = Array.from(document.querySelectorAll('[data-slidev-no]')).find(e => getComputedStyle(e).display !== 'none')
      return { href: location.href, domNo: el ? Number(el.getAttribute('data-slidev-no')) : null, textLen: el ? el.innerText.length : 0 }
    })()`)
  }

  // Bidirectional 7-op check with bringToFront before reading DOM
  const syncOps = []
  const runOp = async (name, fn) => {
    await fn()
    await new Promise(r => setTimeout(r, 400))
    const pDom = await readActiveDomNo()
    const pUrl = parseSlidevUrl(pDom.href)
    const rUrl = parseSlidevUrl(await pres.eval('location.href'))
    syncOps.push({ name, projPage: pUrl.page, projStep: pUrl.step, projDomNo: pDom.domNo, presPage: rUrl.page, presStep: rUrl.step, inSync: pUrl.page === rUrl.page && pUrl.step === rUrl.step && pDom.domNo === rUrl.page })
  }
  await runOp('Init_P01', async () => {})
  await runOp('Pres_Right_P02_s0', async () => pres.pressKey('ArrowRight', 'ArrowRight', 39))
  await runOp('Pres_Right_P02_s1', async () => pres.pressKey('ArrowRight', 'ArrowRight', 39))
  await runOp('Proj_Right_P02_s2', async () => proj.pressKey('ArrowRight', 'ArrowRight', 39))
  await runOp('Proj_Left_P02_s1', async () => proj.pressKey('ArrowLeft', 'ArrowLeft', 37))
  await runOp('Pres_Left_P02_s0', async () => pres.pressKey('ArrowLeft', 'ArrowLeft', 37))
  await runOp('Pres_Left_P01_s0', async () => pres.pressKey('ArrowLeft', 'ArrowLeft', 37))

  // Verify ALL 40 pages sync (URL + visible active DOM slide) + notes presence + non-leakage
  const pageChecks = []
  for (const s of STRUCT.slides) {
    const pNum = s.slide
    await pres.bringToFront()
    await pres.navigate(`${srv.baseUrl}/presenter/${pNum}`, 420)
    await new Promise(r => setTimeout(r, 250))
    const rState = await pres.eval(`(() => ({
      href: location.href,
      noteText: document.querySelector('.slidev-note')?.innerText?.trim() || '',
      hasMain: !!document.querySelector('.grid-section.main'),
      hasNext: !!document.querySelector('.grid-section.next'),
    }))()`)
    const pDom = await readActiveDomNo()
    const pUrl = parseSlidevUrl(pDom.href)
    const rUrl = parseSlidevUrl(rState.href)

    const cleanExp = s.notes_full.replace(/\[click\]/g, '').replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, '')
    const cleanAct = rState.noteText.replace(/\s+/g, '')
    const noteMatched = cleanAct.includes(cleanExp.slice(0, 20)) && cleanAct.includes(cleanExp.slice(-20))

    const projText = await proj.eval(`(() => {
      const el = Array.from(document.querySelectorAll('[data-slidev-no]')).find(e => getComputedStyle(e).display !== 'none')
      return el ? el.textContent.replace(/\\s+/g, '') : ''
    })()`)
    const noteFirst = (s.notes_full.split('\n')[0] || '').replace(/\*\*/g, '').replace(/\s+/g, '')
    const noteLeaked = noteFirst.length >= 6 && projText.includes(noteFirst)

    pageChecks.push({
      page: s.page,
      synced: pUrl.page === pNum && rUrl.page === pNum && pDom.domNo === pNum,
      projPage: pUrl.page,
      projDomNo: pDom.domNo,
      presPage: rUrl.page,
      noteMatched,
      noteLeaked,
      hasMain: rState.hasMain,
      hasNext: rState.hasNext,
    })
  }

  // Merge into a04_ledger.json
  const old = JSON.parse(readFileSync(join(SCRATCH, 'a04_ledger.json'), 'utf-8'))
  const merged = {
    ...old,
    syncOps,
    pageChecks40: pageChecks,
    summary: {
      syncOpsPassed: syncOps.filter(x => x.inSync).length,
      syncOpsTotal: syncOps.length,
      pagesSynced40: pageChecks.filter(x => x.synced).length,
      notesMatched40: pageChecks.filter(x => x.noteMatched).length,
      notesLeaked40: pageChecks.filter(x => x.noteLeaked).length,
      finalStepSynced: old.pages.filter(x => x.syncedAtFinalStep === true).length,
      finalStepTotal: old.pages.filter(x => x.syncedAtFinalStep !== null).length,
      projErrors: proj.errors,
      presErrors: pres.errors,
    },
  }
  writeFileSync(join(SCRATCH, 'a04_ledger.json'), JSON.stringify(merged, null, 2), 'utf-8')
  console.log(JSON.stringify(merged.summary, null, 2))
} finally {
  await chrome.shutdown()
  srv.proc.kill()
}
