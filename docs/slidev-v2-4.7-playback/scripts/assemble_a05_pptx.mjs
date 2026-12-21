import { readFileSync, writeFileSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const SLIDEV_DIR = '<REPO>/materials\\slidev-v2'
const MATERIALS_DIR = '<REPO>/materials'
const SCRATCH = 'C:\\Users\\Xu\\.gemini\\antigravity\\brain\\6360446f-a697-45b7-87d7-01e6a6a33a7b\\scratch'

const manifest = JSON.parse(readFileSync(join(SCRATCH, 'a05_png_manifest.json'), 'utf-8'))
const req = createRequire(join(SLIDEV_DIR, 'package.json'))
const PptxGenJS = req('pptxgenjs')

const SLIDE_W = 13.333333
const SLIDE_H = 7.5
const BUILD_SHA = manifest.buildSha

function sha256File(p) {
  return createHash('sha256').update(readFileSync(p)).digest('hex')
}

function cleanNoteSegment(s) {
  return (s || '').replace(/\r\n/g, '\n').trim()
}

const p40PptxAppendix = [
  '',
  '---',
  '[PowerPoint 版链接与离线语料说明]',
  '1. 本页 18 项在线资料（4 项 Dify 官方文档 + 14 项冻结基线 193c70b 仓库资料）已叠加标准 PowerPoint 超链接热区，联网放映时可直接点击打开；静态截图本身不保留 Vue 交互或 HTML 下载行为。',
  '2. 三份 L1 实验语料（guide-original.md、guide-clean.md、guide-limited.md）随 Slidev 候选离线包（dist/practicum/）及仓库公开目录独立提供，不在 PPTX 内嵌不可达的相对下载链接。',
].join('\n')

function addP40Hyperlinks(pptx, slide) {
  for (const lk of manifest.p40Links) {
    // Convert normalized [0..1] coords to inches on 13.333333 x 7.5 canvas
    const x = +(lk.x * SLIDE_W).toFixed(4)
    const y = +(lk.y * SLIDE_H).toFixed(4)
    const w = +(lk.w * SLIDE_W).toFixed(4)
    const h = +(lk.h * SLIDE_H).toFixed(4)
    slide.addShape(pptx.ShapeType.rect, {
      x, y, w, h,
      fill: { color: 'FFFFFF', transparency: 100 },
      line: { color: 'FFFFFF', transparency: 100 },
      hyperlink: { url: lk.href, tooltip: `${lk.text} (${lk.href})` },
    })
  }
}

async function buildDeck({ mode, outPath }) {
  const pptx = new PptxGenJS()
  pptx.layout = 'LAYOUT_WIDE'
  pptx.author = 'Dify 技术沙龙项目组'
  pptx.company = 'Dify_salong (Slidev 52.14.2 -> PptxGenJS 4.0.1)'
  pptx.title = mode === '124'
    ? 'Dify 与大模型应用开发（P01–P40 PowerPoint 分步演示版 · 124 页）'
    : 'Dify 与大模型应用开发（P01–P40 PowerPoint 完整画面版 · 40 页）'
  pptx.subject = `4.7 全稿精修同源静态保真转换 | Source SHA: ${BUILD_SHA}`

  const items = mode === '124'
    ? manifest.states124
    : manifest.states124.filter(st => st.step === st.maxClicks)

  const mapping = []
  let physNo = 0

  for (const st of items) {
    physNo++
    const slide = pptx.addSlide()
    slide.background = { color: 'FFFFFF' }
    slide.addImage({
      path: st.optPngPath || st.pngPath,
      x: 0,
      y: 0,
      w: SLIDE_W,
      h: SLIDE_H,
    })

    let noteText = ''
    let noteSource = ''

    if (mode === '124') {
      const totalSteps = st.maxClicks + 1
      const firstLineHeader = cleanNoteSegment(st.noteSegments[0]).split('\n')[0] || st.pageTag
      if (st.maxClicks === 0) {
        noteText = `[当前位置：${st.pageTag}（共 1 态 · 完整画面）]\n\n${cleanNoteSegment(st.noteSegments[0])}`
        noteSource = `slides.md ${st.pageTag} 全段（无 [click]）`
      } else if (st.step === 0) {
        noteText = `[当前位置：${st.pageTag} · 第 1/${totalSteps} 态（首态）]\n\n${cleanNoteSegment(st.noteSegments[0])}`
        noteSource = `slides.md ${st.pageTag} 段 0（首态，首个 [click] 之前）`
      } else {
        noteText = `[当前位置：${st.pageTag} · 第 ${st.step + 1}/${totalSteps} 态（第 ${st.step}/${st.maxClicks} 次揭示）]\n${firstLineHeader}\n\n${cleanNoteSegment(st.noteSegments[st.step])}`
        noteSource = `slides.md ${st.pageTag} 段 ${st.step}（第 ${st.step} 个 [click] 之后）`
      }
    } else {
      // 40-page full version: keep 100% of logical page's complete speaker notes
      if (st.maxClicks === 0) {
        noteText = cleanNoteSegment(st.noteFull)
        noteSource = `slides.md ${st.pageTag} 完整讲者备注（单态页）`
      } else {
        const segs = st.noteSegments.map((seg, idx) => {
          const clean = cleanNoteSegment(seg)
          if (idx === 0) return clean
          return `【揭示 ${idx}/${st.maxClicks}】${clean}`
        })
        noteText = segs.join('\n\n')
        noteSource = `slides.md ${st.pageTag} 完整讲者备注（含首态与全部 ${st.maxClicks} 次揭示分段）`
      }
    }

    if (st.page === 40) {
      addP40Hyperlinks(pptx, slide)
      noteText += p40PptxAppendix
      noteSource += ' + P40 PowerPoint 链接与离线语料说明'
    }

    slide.addNotes(noteText)

    mapping.push({
      physicalSlide: physNo,
      logicalPage: st.pageTag,
      step: st.step,
      maxClicks: st.maxClicks,
      pngFile: st.pngName,
      pngSize: st.pngSize,
      noteSource,
      noteChars: noteText.length,
      notePreview: noteText.replace(/\s+/g, ' ').slice(0, 90),
      hyperlinksAdded: st.page === 40 ? manifest.p40Links.length : 0,
    })
  }

  await pptx.writeFile({ fileName: outPath })
  const sizeBytes = statSync(outPath).size
  const sha256 = sha256File(outPath)
  return {
    mode,
    filePath: outPath,
    slideCount: physNo,
    sizeBytes,
    sizeMB: +(sizeBytes / (1024 * 1024)).toFixed(3),
    sha256,
    mapping,
  }
}

const out124 = join(MATERIALS_DIR, 'Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx')
const out40 = join(MATERIALS_DIR, 'Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx')

const r124 = await buildDeck({ mode: '124', outPath: out124 })
const r40 = await buildDeck({ mode: '40', outPath: out40 })

const meta = {
  sourceSha: BUILD_SHA,
  generatedAt: new Date().toISOString(),
  exportTool: `Chrome CDP 1920x1080 Lossless PNG + PptxGenJS ${manifest.pptxgenjsVersion} (locked in package-lock.json)`,
  layout: '16:9 Widescreen (13.3333 in x 7.5 in, 12192000 x 6858000 EMU)',
  p40OnlineHyperlinksCount: manifest.p40Links.length,
  p40Links: manifest.p40Links,
  deck124: { ...r124, mapping: undefined },
  deck40: { ...r40, mapping: undefined },
}

writeFileSync(join(SCRATCH, 'a05_pptx_124_mapping.json'), JSON.stringify(r124.mapping, null, 2), 'utf-8')
writeFileSync(join(SCRATCH, 'a05_pptx_40_mapping.json'), JSON.stringify(r40.mapping, null, 2), 'utf-8')
writeFileSync(join(SCRATCH, 'a05_pptx_meta.json'), JSON.stringify(meta, null, 2), 'utf-8')
console.log(JSON.stringify(meta, null, 2))
