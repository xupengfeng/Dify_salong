<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed, useId } from 'vue'

const { $clicks: step } = useSlideContext()

const tip = 'loan-path-' + useId()
const nodes = [
  ['用户输入', 0], ['意图分类', 1], ['查询改写', 2], ['知识检索', 0],
  ['条件分支', 3], ['回答 LLM', 0], ['直接回复', 0],
].map(([label, phase], i) => ({ label, phase, x: 136 + i * 169.6 }))
const path = computed(() => nodes.filter(n => n.phase <= step.value))
const branches = [
  { x: nodes[1].x, y: 482, len: 118, phase: 1, cond: '用法', label: '直接回复用法' },
  { x: nodes[1].x, y: 552, len: 118, phase: 1, cond: '代办/超范围', label: '直接回复权限边界' },
  { x: nodes[4].x, y: 492, len: 130, phase: 3, cond: '空数组 []', label: '空列表直接回复' },
]
const goals = [
  '单轮规则查询需要原问输入、条款检索与可核对答复。',
  '用法咨询与代办请求在检索前经互斥短出口直接终止。',
  '多轮追问结合历史改写检索句，同时保留原问送入回答端。',
  '检索成功后先执行判空（IF 跳过回答 LLM），非空再核对条款适用性。',
]
const findings = [
  'V01　4 节点最小链无改写节点：sys.query 直入检索与回答 LLM，直接回复读取 LLM.text。',
  'V02–V04　7 节点引入意图分类与两条短出口，仅规则查询进入知识检索。',
  'V05–V10　8 节点检索改读 查询改写.text；回答端同步保留原问、改写句与 知识检索.result。',
  'V11–V13　10 节点共 9 条连线；空数组 IF 仅跳过回答 LLM（前置分类与改写仍可已执行）。',
]
</script>

<template>
  <p class="scope">Chatflow · 本机预览</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="从最小 RAG 到十节点 Chatflow 的控制流与核心数据流">
    <title>四至十节点控制流与核心变量数据流</title>
    <desc>实线表示控制流且分支出口互斥，虚线与变量名标明 sys.query、查询改写.text、知识检索.result 与 LLM.text 的数据流向。</desc>
    <defs>
      <marker v-for="(fill, i) in ['var(--line)', 'var(--blue)']" :id="tip + i" :key="i" markerUnits="userSpaceOnUse"
              markerWidth="13" markerHeight="12" refX="12" refY="6" orient="auto"><path d="M0 0L13 6L0 12Z" :fill="fill"/></marker>
    </defs>

    <text x="64" y="178" class="heavy" style="font-size: 27px">{{ goals[step] }}</text>
    <text x="1216" y="178" text-anchor="end" class="accent heavy" style="font-size: 27px">{{ [4, 7, 8, 10][step] }} 个节点</text>

    <!-- Legend distinguishing control flow vs data flow -->
    <g transform="translate(64 205)">
      <path d="M0 -6H36" class="line" :marker-end="`url(#${tip}0)`"/>
      <text x="46" class="source">控制流（实线 · 分支出口互斥）</text>
      <path d="M350 -6H386" class="line" stroke-dasharray="6 5" :marker-end="`url(#${tip}0)`"/>
      <text x="396" class="source">核心数据流（虚线 · 关键变量读取）</text>
    </g>

    <!-- Nested non-crossing data flow tracks entering 回答 LLM from outside in -->
    <!-- Track 1 (outermost): sys.query -> 回答 LLM (x=1008) -->
    <path d="M136 340V248H1008V340" class="line" stroke-dasharray="8 6" :marker-end="`url(#${tip}0)`"/>
    <text x="572" y="239" text-anchor="middle" class="hint" style="font-size: 19px">
      <tspan class="plan-var">sys.query</tspan>（原始问题 → 回答端）
    </text>

    <!-- Track 2 (middle): 查询改写.text -> 回答 LLM (x=984) -->
    <g v-if="step >= 2">
      <path d="M475.2 340V282H984V340" :class="step === 2 ? 'emphasis' : 'line'" stroke-dasharray="8 6"
            :marker-end="`url(#${tip}${step === 2 ? 1 : 0})`"/>
      <text x="730" y="274" text-anchor="middle" style="font-size: 19px" :class="step === 2 ? 'accent heavy' : 'hint'">
        <tspan class="plan-var">查询改写.text</tspan>（改写问题 → 回答端）
      </text>
    </g>

    <!-- Track 3 (innermost): 知识检索.result -> 回答 LLM Context (x=960) -->
    <g v-if="step === 3">
      <path d="M644.8 340V314H960V340" class="emphasis" stroke-dasharray="7 5" :marker-end="`url(#${tip}1)`"/>
      <text x="802" y="307" text-anchor="middle" style="font-size: 18px" class="accent heavy">
        <tspan class="plan-var">知识检索.result</tspan>（Context）
      </text>
    </g>

    <!-- Main control flow nodes and edges -->
    <g v-for="(node, i) in path" :key="node.label">
      <path v-if="i" :d="`M${path[i - 1].x + 68} 379H${node.x - 69}`" class="line" :marker-end="`url(#${tip}0)`"/>
      <rect :x="node.x - 68" y="342" width="136" height="74" rx="5"
            :fill="node.phase === step ? 'var(--tint)' : 'var(--paper)'"
            :stroke="node.phase === step ? 'var(--blue)' : 'var(--line)'" stroke-width="2"/>
      <text :x="node.x" y="387" text-anchor="middle" class="heavy" style="font-size: 22px">{{ node.label }}</text>
    </g>

    <!-- Control-flow edge conditions & inline variable tags -->
    <text v-if="step === 0" x="390" y="366" class="hint" text-anchor="middle" style="font-size: 19px">
      <tspan class="plan-var">sys.query</tspan>
    </text>
    <text v-if="step === 1" x="475" y="366" class="hint" text-anchor="middle" style="font-size: 19px">
      规则查询 · <tspan class="plan-var">sys.query</tspan>
    </text>
    <text v-if="step >= 2" x="390" y="332" class="hint" text-anchor="middle" style="font-size: 19px">规则查询</text>
    <text v-if="step >= 2" x="560" y="332" class="hint" text-anchor="middle" style="font-size: 18px">
      <tspan class="plan-var">改写.text</tspan>
    </text>
    <text v-if="step < 3" x="814" y="366" class="hint" text-anchor="middle" style="font-size: 19px">
      <tspan class="plan-var">知识检索.result</tspan>
    </text>
    <text v-if="step === 3" x="730" y="436" class="hint" text-anchor="middle" style="font-size: 17px">
      <tspan class="plan-var">result</tspan> 判空
    </text>
    <text v-if="step === 3" x="899" y="436" class="hint" text-anchor="middle" style="font-size: 19px">非空 (ELSE)</text>
    <text x="1069" y="436" class="hint" text-anchor="middle" style="font-size: 18px">
      <tspan class="plan-var">LLM.text</tspan>
    </text>

    <!-- Mutually exclusive downward branches with explicit condition labels -->
    <g v-for="b in branches.filter(b => b.phase <= step)" :key="b.label">
      <path :d="`M${b.x} 416V${b.y}h${b.len}`" :class="b.phase === step ? 'emphasis' : 'line'"
            :marker-end="`url(#${tip}${b.phase === step ? 1 : 0})`"/>
      <text :x="b.x + b.len / 2 + 4" :y="b.y - 10" text-anchor="middle" style="font-size: 18px"
            :class="b.phase === step ? 'accent heavy' : 'hint'">{{ b.cond }}</text>
      <text :x="b.x + b.len + 14" :y="b.y + 8" style="font-size: 22px" :class="{ 'accent heavy': b.phase === step }">{{ b.label }}</text>
    </g>

    <g v-if="step === 0" style="font-size: 24px">
      <text x="64" y="502">4 节点最小链没有改写节点：原问同时作为检索输入与回答端输入，直接回复读取 <tspan class="plan-var">LLM.text</tspan>。</text>
      <text x="64" y="556" class="heavy">首条验收证据：申请入口与表一第 2 行一致。</text>
    </g>
    <g v-if="step === 2" style="font-size: 22px">
      <text x="748" y="492" class="heavy">改写只补有历史依据的条件</text>
      <text x="748" y="532" class="hint">回答 LLM 同收原问、改写句与检索片段。</text>
    </g>
    <text v-if="step === 3" x="64" y="618" class="source">
      四项核心数据对象：sys.query（原问）｜ 查询改写.text（改写句）｜ 知识检索.result（候选）｜ LLM.text（答复）
    </text>

    <text x="64" y="668" style="font-size: 23px" class="heavy">{{ findings[step] }}</text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .plan-var { font-family: Consolas, monospace; font-weight: 600; }
</style>
