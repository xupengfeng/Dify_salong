import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { launchChrome, createPage, startPlayServer } from './cdp_helper.mjs'

const SLIDEV_DIR = '<REPO>/materials\\slidev-v2'
const OUT_DIR = 'C:\\Users\\Xu\\.gemini\\antigravity\\brain\\6360446f-a697-45b7-87d7-01e6a6a33a7b\\scratch\\p33_verify'
mkdirSync(OUT_DIR, { recursive: true })

const srv = await startPlayServer(SLIDEV_DIR)
const chrome = await launchChrome({ headless: true })

try {
  const results = {}
  for (const [label, w, h] of [['1280x720', 1280, 720], ['960x540', 960, 540]]) {
    const page = await createPage(chrome.client, { width: w, height: h })
    await page.navigate(`${srv.baseUrl}/33`, 1200)

    const inspectState = async (tag) => {
      const info = await page.eval(`(() => {
        const texts = Array.from(document.querySelectorAll('svg.lesson-figure text')).map(el => {
          const b = el.getBBox()
          return { text: el.textContent.trim().replace(/\\s+/g, ' '), x: b.x, y: b.y, w: b.width, h: b.height, right: b.x + b.width, bottom: b.y + b.height }
        })
        const target = texts.find(t => t.text.includes('我的借阅'))
        const rects = Array.from(document.querySelectorAll('svg.lesson-figure > g > rect')).map(r => ({
          x: +r.getAttribute('x'), y: +r.getAttribute('y'), w: +r.getAttribute('width'), h: +r.getAttribute('height'),
          right: +r.getAttribute('x') + +r.getAttribute('width')
        }))
        return {
          href: location.href,
          title: document.querySelector('h1')?.textContent?.trim(),
          pageNo: document.querySelector('.lecture-no')?.textContent?.trim(),
          targetText: target,
          upperCardRight: 562 + 654,
          marginRight: target ? (1216 - target.right) : null,
          hasStep1Marker: texts.some(t => t.text.includes('核对日期依据')),
          bottomConclusion: texts.filter(t => t.y > 630).map(t => t.text),
          allTextsCount: texts.length,
        }
      })()`)
      await page.screenshot(join(OUT_DIR, `p33-${label}-${tag}.jpg`), { format: 'jpeg', quality: 94 })
      return info
    }

    const s0 = await inspectState('step0')
    await page.pressKey('ArrowRight', 'ArrowRight', 39)
    await new Promise(r => setTimeout(r, 500))
    const s1 = await inspectState('step1')
    await page.pressKey('ArrowLeft', 'ArrowLeft', 37)
    await new Promise(r => setTimeout(r, 500))
    const s0Back = await inspectState('step0-back')

    results[label] = {
      step0: s0,
      step1: s1,
      step0Back: s0Back,
      errors: page.errors,
      badResponses: page.badResponses,
    }
  }

  writeFileSync(join(OUT_DIR, 'p33_results.json'), JSON.stringify(results, null, 2), 'utf-8')
  console.log(JSON.stringify(results, null, 2))
} finally {
  await chrome.shutdown()
  srv.proc.kill()
}
