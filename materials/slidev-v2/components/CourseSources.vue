<script setup>
import '../salon.css'

const repo = 'https://github.com/xupengfeng/Dify_salong/blob/193c70ba05cc292dd30f0c0c265aaf5dc717d5d7/'
const doc = path => repo + 'docs/' + path
const dify = 'https://docs.dify.ai/en/cloud/use-dify/'
const lab = 'runs/2026-12-15-p29-p34/'
const sources = '沙龙第三阶段第五章与资源索引教学内容设计稿.md'
const groups = [
  ['Dify 官方资料', [
    ['1.18.0 发行说明', 'https://github.com/langgenius/dify/releases/tag/1.18.0'],
    ['Workflow 与 Chatflow', dify + 'build/workflow-chatflow'],
    ['LLM 节点', dify + 'nodes/llm'],
    ['知识检索', dify + 'nodes/knowledge-retrieval'],
  ]],
  ['原理与方法', [
    ['核心技术调研', doc('沙龙核心技术知识调研.md')],
    ['原始文献', doc(sources + '#literature')],
    ['技术选型矩阵', doc(sources + '#p37')],
    ['版本与实现依据', doc('沙龙核心技术证据与来源台账.md#retrieval')],
    ['4.7 知识修订', doc('沙龙第四阶段4.7知识专项评审与分批修订实施方案.md')],
  ]],
  ['实验文件下载', [
    ['L1 原始表格', '/practicum/guide-original.md'],
    ['清洗稿 · B 库', '/practicum/guide-clean.md'],
    ['缺项对照稿', '/practicum/guide-limited.md'],
  ]],
  ['实机记录', [
    ['V01–V16', doc(lab + 'README.md')],
    ['脱敏运行数据', doc(lab + 'runs.json')],
    ['六次召回对照', doc('沙龙核心技术证据与来源台账.md#ranking')],
    ['引用与历史故障', doc('沙龙核心技术证据与来源台账.md#trace')],
  ]],
  ['图例与署名', [
    ['D01–D13', doc('视觉案例库/整页课件与章节节奏.md#index')],
    ['R01–R12', doc('沙龙核心技术证据与来源台账.md#references')],
    ['R13–R21', doc('视觉案例库/技术图例补充索引.md#index')],
    ['实验截图', doc('runs/本机Dify实验复现与课件截图索引.md')],
    ['标识与出处', doc(sources + '#p40')],
  ]],
]
</script>

<template>
  <p class="scope">Dify 1.18.0 · 课后查阅</p>
  <div class="salon resources">
    <section v-for="([label, links], i) in groups" :key="label">
      <h2>{{ label }}</h2>
      <div>
        <a v-for="[text, href] in links" :key="text" :href="href" :download="i === 2 ? '' : null"
           :target="i === 2 ? '_self' : '_blank'" rel="noopener noreferrer" @click.stop="$event.currentTarget.blur()">{{ text }}</a>
      </div>
    </section>
    <p class="summary">三份 L1 语料随包离线提供；仓库资料锚定已核验冻结提交 193c70b（需联网），原始图例与署名按索引回查。</p>
  </div>
</template>

<style scoped>
.resources section { display:grid; grid-template-columns:230px 1fr; align-items:center; min-height:86px; border-bottom:1.5px solid var(--rule); }
.resources section:first-child { border-top:2px solid var(--line); }
.resources h2 { font-size:25px; font-weight:700; }
.resources section div { display:flex; gap:26px; align-items:center; }
.resources a { font-size:22px; line-height:1.55; font-weight:500; color:var(--blue); text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:6px; white-space:nowrap; }
.resources a:hover, .resources a:focus-visible { background:var(--tint); }
.resources .summary { color:var(--muted); font-size:21px; font-weight:400; }
</style>
