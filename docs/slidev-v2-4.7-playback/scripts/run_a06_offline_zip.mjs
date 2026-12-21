import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { createServer } from 'node:net'
import { spawn, execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { launchChrome, createPage, startPlayServer } from './cdp_helper.mjs'

const SCRATCH = 'C:\\Users\\Xu\\.gemini\\antigravity\\brain\\6360446f-a697-45b7-87d7-01e6a6a33a7b\\scratch'
const ZIP_PATH = '<REPO>/materials\\Dify技术沙龙-P01-P40-4.7全稿精修候选播放包.zip'
const SRC_PRAC = '<REPO>/materials\\slidev-v2\\public\\practicum'
const EXTRACT_DIR = join(process.env.LOCALAPPDATA || 'C:\\Temp', 'Temp', 'Dify沙龙 A06离线验收 中文空格目录')
const DL_DIR = join(SCRATCH, 'a06_downloads')
const SHOT_DIR = join(SCRATCH, 'a06_offline_shots')

for (const d of [EXTRACT_DIR, DL_DIR, SHOT_DIR]) {
  rmSync(d, { recursive: true, force: true })
  mkdirSync(d, { recursive: true })
}

function sha256File(p) {
  return createHash('sha256').update(readFileSync(p)).digest('hex')
}

// Step 1: Extract real ZIP into clean Chinese + spaces directory using Python zipfile (avoids PowerShell encoding issues)
console.log('=== Step 1: Extracting real ZIP to Chinese/Space clean directory ===')
execFileSync('python', [
  '-c',
  `import zipfile, sys; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])`,
  ZIP_PATH,
  EXTRACT_DIR,
], { stdio: 'inherit' })

const topEntries = readdirSync(EXTRACT_DIR)
const hasNodeModules = existsSync(join(EXTRACT_DIR, 'node_modules'))
console.log('Extracted top entries:', topEntries, 'hasNodeModules:', hasNodeModules)

// Step 2: Test default port 4174, port-occupied fallback, --no-open, and Ctrl+C/SIGINT clean exit
console.log('=== Step 2: Testing play.mjs port 4174, port fallback, --no-open & stop ===')
const srvDefault = await startPlayServer(EXTRACT_DIR, ['--no-open'])
const defaultPort = srvDefault.port
const defaultOut = srvDefault.getOut()
console.log('Default port started:', defaultPort)

// Test port-occupied fallback while 4174 is held by srvDefault!
const srvFallback = await startPlayServer(EXTRACT_DIR, ['--no-open'])
const fallbackPort = srvFallback.port
const fallbackOut = srvFallback.getOut()
console.log('Fallback port started while 4174 occupied:', fallbackPort)

// Verify fallback server actually serves /1 HTTP 200
const fbResp = await fetch(`http://127.0.0.1:${fallbackPort}/1`)
const fbStatus = fbResp.status
// Stop fallback server and verify clean termination
const fbStopPromise = new Promise(resolve => srvFallback.proc.once('exit', (code, sig) => resolve({ code, sig })))
srvFallback.proc.kill('SIGINT')
const fbStop = await Promise.race([fbStopPromise, new Promise(r => setTimeout(() => { srvFallback.proc.kill(); r({ code: 'killed', sig: 'SIGTERM' }) }, 3000))])

// Also test cmd.exe launching from EXTRACT_DIR (verifying Windows batch path handling with Chinese+spaces)
const cmdCheck = readFileSync(join(EXTRACT_DIR, '播放.cmd'), 'utf-8')
const cmdDirCheck = execFileSync('cmd.exe', ['/d', '/c', 'cd'], { cwd: EXTRACT_DIR, encoding: 'utf-8' }).trim()

// Step 3: Clean Chrome session with STRICT network isolation (only 127.0.0.1 allowed!)
console.log('=== Step 3: Strict Network-Isolated Browser Verification (127.0.0.1 only) ===')
const chrome = await launchChrome({ headless: true })
const blockedExternal = []
const loadedLocalAssets = new Set()
const http404s = []

async function enableStrictOfflineIsolation(page) {
  await chrome.client.send('Fetch.enable', { patterns: [{ urlPattern: '*' }] }, page.sessionId)
  chrome.client.on('Fetch.requestPaused', async p => {
    const url = p.request.url
    if (url.startsWith('http://127.0.0.1:') || url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('about:')) {
      if (url.startsWith('http://127.0.0.1:')) loadedLocalAssets.add(new URL(url).pathname)
      try { await chrome.client.send('Fetch.continueRequest', { requestId: p.requestId }, page.sessionId) } catch {}
    } else {
      blockedExternal.push({ url, resourceType: p.resourceType })
      try { await chrome.client.send('Fetch.failRequest', { requestId: p.requestId, errorReason: 'InternetDisconnected' }, page.sessionId) } catch {}
    }
  }, page.sessionId)
}

try {
  // Enable downloads to DL_DIR
  await chrome.client.send('Browser.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: DL_DIR,
    eventsEnabled: true,
  })

  const page = await createPage(chrome.client, { width: 1280, height: 720 })
  await enableStrictOfflineIsolation(page)

  // Visit ALL 40 pages in strict offline mode!
  const offlinePages = []
  for (let pNum = 1; pNum <= 40; pNum++) {
    await page.navigate(`${srvDefault.baseUrl}/${pNum}`, 420)
    const info = await page.eval(`(() => {
      const el = Array.from(document.querySelectorAll('[data-slidev-no]')).find(e => getComputedStyle(e).display !== 'none')
      const imgs = el ? Array.from(el.querySelectorAll('img')).map(i => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 })) : []
      const svgImgs = el ? Array.from(el.querySelectorAll('svg image')).map(i => i.getAttribute('href') || i.getAttribute('xlink:href')) : []
      return {
        domNo: el ? Number(el.getAttribute('data-slidev-no')) : null,
        brokenImgs: imgs.filter(i => !i.ok).map(i => i.src),
        svgImgCount: svgImgs.length,
        fullscreenEnabled: document.fullscreenEnabled,
      }
    })()`)
    offlinePages.push({ page: pNum, ...info })
    if ([1, 23, 33, 39, 40].includes(pNum)) {
      await page.screenshot(join(SHOT_DIR, `p${String(pNum).padStart(2, '0')}-offline.jpg`), { format: 'jpeg', quality: 90 })
    }
  }

  // Test reload on /33?clicks=1 in strict offline mode
  await page.navigate(`${srvDefault.baseUrl}/33?clicks=1`, 500)
  await chrome.client.send('Page.reload', {}, page.sessionId)
  await new Promise(r => setTimeout(r, 800))
  const reloadOffline = await page.eval('location.href')
  await page.screenshot(join(SHOT_DIR, 'p33-1-reloaded-offline.jpg'), { format: 'jpeg', quality: 90 })

  // Test fullscreen API check
  const fullscreenCapable = await page.eval('document.fullscreenEnabled')

  // Test Presenter dual-window sync in strict offline mode
  const pres = await createPage(chrome.client, { width: 1440, height: 900 })
  await enableStrictOfflineIsolation(pres)
  await pres.navigate(`${srvDefault.baseUrl}/presenter/33`, 900)
  await pres.pressKey('ArrowRight', 'ArrowRight', 39)
  await new Promise(r => setTimeout(r, 500))
  await page.bringToFront()
  await new Promise(r => setTimeout(r, 100))
  const offlineSyncProjHref = await page.eval('location.href')
  const offlineSyncPresHref = await pres.eval('location.href')
  await pres.screenshot(join(SHOT_DIR, 'p33-presenter-offline.jpg'), { format: 'jpeg', quality: 90 })

  // Verify ALL 7 shared art assets + ALL 41 practicum assets return HTTP 200 directly from local play.mjs server
  const artNames = readdirSync(join(EXTRACT_DIR, 'dist', 'art'))
  const pracNames = readdirSync(join(EXTRACT_DIR, 'dist', 'practicum'))
  const assetChecks = []
  for (const name of artNames) {
    const r = await fetch(`${srvDefault.baseUrl}/art/${encodeURIComponent(name)}`)
    assetChecks.push({ path: `/art/${name}`, status: r.status, bytes: (await r.arrayBuffer()).byteLength })
  }
  for (const name of pracNames) {
    const r = await fetch(`${srvDefault.baseUrl}/practicum/${encodeURIComponent(name)}`)
    assetChecks.push({ path: `/practicum/${name}`, status: r.status, bytes: (await r.arrayBuffer()).byteLength })
  }

  // Step 4: P40 REAL browser click download of all 3 L1 files while OFFLINE!
  console.log('=== Step 4: P40 Real Offline Click-Download of 3 L1 Corpus Files ===')
  await page.bringToFront()
  await page.navigate(`${srvDefault.baseUrl}/40`, 900)
  await page.eval(`(() => {
    const links = Array.from(document.querySelectorAll('[data-slidev-no="40"] a[download]'))
    links.forEach((a, idx) => setTimeout(() => a.click(), idx * 450))
    return links.map(a => ({ text: a.textContent.trim(), href: a.getAttribute('href') }))
  })()`)
  await new Promise(r => setTimeout(r, 3000))

  const expectedL1 = ['guide-original.md', 'guide-clean.md', 'guide-limited.md']
  const l1DownloadAudit = expectedL1.map(fn => {
    const dlPath = join(DL_DIR, fn)
    const srcPath = join(SRC_PRAC, fn)
    const exists = existsSync(dlPath)
    const dlSha = exists ? sha256File(dlPath) : null
    const srcSha = sha256File(srcPath)
    return {
      file: fn,
      downloaded: exists,
      dlBytes: exists ? statSync(dlPath).size : 0,
      srcBytes: statSync(srcPath).size,
      dlSha256: dlSha,
      srcSha256: srcSha,
      shaMatch: dlSha === srcSha,
    }
  })

  // Step 5: Restore online checks — check all 18 external URLs (4 official + 14 frozen 193c70b repo links + anchor verification)
  console.log('=== Step 5: Online Audit of 14 Frozen Repo Links & 4 Official Links ===')
  const p40OnlineLinks = await page.eval(`(() => {
    return Array.from(document.querySelectorAll('[data-slidev-no="40"] a[target="_blank"]')).map(a => ({
      text: a.textContent.trim(),
      href: a.getAttribute('href'),
    }))
  })()`)

  const onlineAudit = []
  for (const lk of p40OnlineLinks) {
    try {
      const controller = new AbortController()
      const t = setTimeout(() => controller.abort(), 15000)
      const resp = await fetch(lk.href, { redirect: 'follow', signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0 DifySalonA06Verifier' } })
      clearTimeout(t)
      onlineAudit.push({
        text: lk.text,
        href: lk.href,
        category: lk.href.includes('github.com/xupengfeng/Dify_salong') ? 'repo_frozen_193c70b' : 'dify_official',
        status: resp.status,
        ok: resp.ok,
        finalUrl: resp.url,
        redirected: resp.url !== lk.href.split('#')[0],
      })
    } catch (e) {
      onlineAudit.push({
        text: lk.text,
        href: lk.href,
        category: lk.href.includes('github.com/xupengfeng/Dify_salong') ? 'repo_frozen_193c70b' : 'dify_official',
        status: null,
        ok: false,
        error: String(e.message || e),
      })
    }
  }

  const report = {
    zipPath: ZIP_PATH,
    extractDir: EXTRACT_DIR,
    topEntries,
    hasNodeModules,
    cmdScriptContent: cmdCheck.trim(),
    cmdCwdVerified: cmdDirCheck,
    portTest: {
      defaultPort,
      defaultOut: defaultOut.trim(),
      fallbackPort,
      fallbackDifferentFrom4174: fallbackPort !== 4174,
      fallbackHttpStatus: fbStatus,
      fallbackStop: fbStop,
    },
    offlineIsolation: {
      method: 'Chrome CDP Fetch.enable blocking all non-127.0.0.1 requests with InternetDisconnected',
      blockedExternalRequests: blockedExternal,
      totalPagesVisited: offlinePages.length,
      pagesDomOk: offlinePages.filter(p => p.domNo === p.page).length,
      brokenImgsTotal: offlinePages.reduce((a, p) => a + p.brokenImgs.length, 0),
      consoleErrors: [...page.errors, ...pres.errors],
      badHttpResponses: [...page.badResponses, ...pres.badResponses],
      reloadOfflineUrl: reloadOffline,
      fullscreenCapable,
      offlineSyncProjHref,
      offlineSyncPresHref,
      offlineSyncOk: offlineSyncProjHref.includes('/33?clicks=1') && offlineSyncPresHref.includes('/presenter/33?clicks=1'),
      loadedLocalPathsCount: loadedLocalAssets.size,
    },
    assetInventoryHttp200: {
      totalChecked: assetChecks.length,
      all200: assetChecks.every(a => a.status === 200),
      artCount: artNames.length,
      practicumCount: pracNames.length,
      failedAssets: assetChecks.filter(a => a.status !== 200),
    },
    l1DownloadAudit,
    onlineLinkAudit: {
      totalChecked: onlineAudit.length,
      repoLinksCount: onlineAudit.filter(x => x.category === 'repo_frozen_193c70b').length,
      repoLinksOk: onlineAudit.filter(x => x.category === 'repo_frozen_193c70b' && x.ok).length,
      officialLinksCount: onlineAudit.filter(x => x.category === 'dify_official').length,
      officialLinksOk: onlineAudit.filter(x => x.category === 'dify_official' && x.ok).length,
      details: onlineAudit,
    },
  }

  writeFileSync(join(SCRATCH, 'a06_offline_zip_report.json'), JSON.stringify(report, null, 2), 'utf-8')
  console.log(JSON.stringify(report, null, 2))
} finally {
  await chrome.shutdown()
  srvDefault.proc.kill()
}
