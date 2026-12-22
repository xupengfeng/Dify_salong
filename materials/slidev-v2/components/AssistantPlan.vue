<script setup>
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed } from 'vue'

const { $clicks: step } = useSlideContext()

// Fixed-coordinate trunk slots (D05/D03 stable topology: nodes never jump across steps)
// Widened processing cards (126px) improve subtitle readability while keeping all 7 slots evenly spaced.
const trunkNodes = [
  { id: 'input', label: '用户输入', phase: 0, kind: 'terminal', x: 64, w: 112 },
  { id: 'router', label: '意图分类', sub: '分类模型', phase: 1, kind: 'gate', x: 214, w: 126 },
  { id: 'rewrite', label: '查询改写', sub: 'LLM · 有记忆', phase: 2, kind: 'llm', x: 388, w: 126 },
  { id: 'kb', label: '知识检索', sub: '单库 · Top K', phase: 0, kind: 'kb', x: 562, w: 126 },
  { id: 'cond', label: '条件分支', sub: 'IF / ELSE', phase: 3, kind: 'gate', x: 736, w: 126 },
  { id: 'llm', label: '回答 LLM', sub: 'LLM', phase: 0, kind: 'llm', x: 910, w: 126 },
  { id: 'reply', label: '直接回复', phase: 0, kind: 'terminal', x: 1102, w: 114 },
].map(n => ({ ...n, cx: n.x + n.w / 2 }))

const activeTrunk = computed(() => trunkNodes.filter(n => n.phase <= step.value))

const stages = ['单轮规则问答', '按用户意图分流', '结合上文改写追问', '判断检索结果是否为空']

const counts = ['4 节点 · 3 线', '7 节点 · 6 线', '8 节点 · 7 线', '10 节点 · 9 线']

function nodeSub(n) {
  if (n.id === 'llm') return step.value >= 2 ? 'LLM · 有记忆' : '原问＋检索证据'
  return n.sub || ''
}
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="四、七、八、十节点 Chatflow 的稳定拓扑演进，区分实线控制流、互斥短出口与虚线核心变量数据流">
    <title>智能问答工作流四至十节点递进式架构</title>
    <desc>按需求依次从四节点扩展至七、八、十节点：实线表示控制流与互斥分支，顶部三轨虚线表示 sys.query、查询改写.text 与 知识检索.result 跨节点变量读取，端点胶囊使全部节点可直观计数。</desc>

    <!-- ==================== D05-STYLE PROGRESSIVE REQUIREMENT STRIP ==================== -->
    <g>
      <g v-for="(stage, idx) in stages.slice(0, step + 1)" :key="stage" :transform="`translate(${64 + idx * 244} 0)`">
        <line x1="0" x2="232" y1="194" y2="194"
              :stroke="idx === step ? 'var(--blue)' : '#CFD7E2'" :stroke-width="idx === step ? 3 : 1.5"/>
        <text x="116" y="177" text-anchor="middle" style="font-size:20px"
              :class="idx === step ? 'accent heavy' : 'hint'">
          {{ stage }}
        </text>
      </g>
      <text x="1216" y="177" text-anchor="end" class="accent heavy" style="font-size:22px; font-family:var(--digits)">
        {{ counts[step] }}
      </text>
    </g>

    <!-- Keep the legend clear of the variable paths. -->
    <g transform="translate(1042 266)">
      <FlowArrow :points="[[0, -6], [34, -6]]" color="var(--ink)" :weight="3" :head="13"/>
      <text x="46" class="hint" style="font-size:18px">执行路径</text>
      <FlowArrow :points="[[0, 38], [34, 38]]" dash="6 4" :weight="2" :head="11"/>
      <text x="46" y="44" class="hint" style="font-size:18px">读取变量</text>
    </g>

    <!-- ==================== UPPER LANE: DEDICATED 3-TRACK DATA BUS ==================== -->
    <!-- Track 1 (outermost, y=256): sys.query -> 回答 LLM (x=1008) -->
    <g>
      <FlowArrow :points="[[120, 370], [120, 256], [1008, 256], [1008, 367]]" dash="6 5" :weight="2" :head="11"/>
      <text x="562" y="245" text-anchor="middle" style="font-size:18px">
        <tspan class="plan-var">sys.query</tspan><tspan class="hint" style="font-size:18px">　原始问题</tspan>
      </text>
    </g>

    <!-- Track 2 (middle, y=296, step >= 2): 查询改写.text -> 知识检索 (x=606) & 回答 LLM (x=974) -->
    <g v-if="step >= 2">
      <FlowArrow :points="[[451, 370], [451, 296], [974, 296], [974, 367]]" dash="6 5" :head="11"
                 :color="step === 2 ? 'var(--blue)' : 'var(--line)'" :weight="step === 2 ? 2.6 : 2"/>
      <!-- Downward tap into 知识检索 (x=606) proving 查询改写.text feeds retrieval too -->
      <FlowArrow :points="[[606, 296], [606, 367]]" dash="6 5" :head="11"
                 :color="step === 2 ? 'var(--blue)' : 'var(--line)'" :weight="step === 2 ? 2.6 : 2"/>
      <circle cx="606" cy="296" r="3.5" :fill="step === 2 ? 'var(--blue)' : 'var(--line)'"/>
      <text x="792" y="285" text-anchor="middle" style="font-size:18px" :class="{ accent: step === 2 }">
        <tspan class="plan-var">查询改写.text</tspan><tspan :class="step === 2 ? 'accent' : 'hint'" style="font-size:17px">　检索与回答共用</tspan>
      </text>
    </g>

    <!-- Track 3 (innermost, y=336, step === 3): 知识检索.result -> 回答 LLM Context (x=940) -->
    <g v-if="step === 3">
      <FlowArrow :points="[[646, 370], [646, 336], [940, 336], [940, 367]]" dash="6 4" :head="11"
                 color="var(--blue)" :weight="2.6"/>
      <text x="793" y="325" text-anchor="middle" class="accent" style="font-size:18px">
        <tspan class="plan-var">知识检索.result</tspan><tspan style="font-size:17px">　绑定 Context</tspan>
      </text>
    </g>

    <!-- ==================== MAIN TRUNK LANE (y=374..448) ==================== -->
    <!-- Solid control-flow edges between adjacent active trunk nodes -->
    <g v-for="(node, i) in activeTrunk" :key="'edge-' + node.id">
      <FlowArrow v-if="i > 0" :points="[[activeTrunk[i - 1].x + activeTrunk[i - 1].w + 6, 411], [node.x - 7, 411]]"
                 :color="node.phase === step ? 'var(--blue)' : 'var(--ink)'" :weight="node.phase === step ? 4 : 3" :head="13"/>
    </g>

    <!-- Terminals, processing steps and decisions have distinct silhouettes. -->
    <g v-for="node in activeTrunk" :key="node.id">
      <path v-if="node.kind === 'gate'" :transform="`translate(${node.x} 374)`"
            d="M14 0H112L126 37L112 74H14L0 37Z" stroke-linejoin="round"
            :fill="node.phase === step ? 'var(--tint)' : 'var(--paper)'"
            :stroke="node.phase === step ? 'var(--blue)' : 'var(--muted)'"
            :stroke-width="node.phase === step ? 2.4 : 1.8"/>
      <rect v-else :x="node.x" y="374" :width="node.w" height="74"
            :rx="node.kind === 'terminal' ? 37 : 10"
            :fill="node.phase === step ? 'var(--tint)' : (node.kind === 'terminal' ? '#F8FAFC' : 'var(--paper)')"
            :stroke="node.phase === step ? 'var(--blue)' : 'var(--line)'"
            :stroke-width="node.phase === step ? 2.4 : 1.8"/>

      <!-- Node primary label & role sub-tag -->
      <text :x="node.cx" :y="node.kind === 'terminal' ? 419 : 407" text-anchor="middle" class="heavy"
            :class="{ accent: node.phase === step }" style="font-size:20.5px">{{ node.label }}</text>
      <text v-if="node.kind !== 'terminal'" :x="node.cx" y="434" text-anchor="middle"
            :class="node.phase === step ? 'accent' : 'hint'" style="font-size:15.5px">{{ nodeSub(node) }}</text>
    </g>

    <!-- Place conditions and short variable names alongside their connections. -->
    <text v-if="step === 0" x="369" y="397" text-anchor="middle" class="plan-var" style="font-size:18px">sys.query</text>
    <text v-if="step === 1" x="451" y="397" text-anchor="middle" style="font-size:18px">
      规则查询　<tspan class="plan-var">sys.query</tspan>
    </text>
    <text v-if="step >= 2" x="364" y="360" text-anchor="middle" class="hint heavy" style="font-size:17px">规则查询</text>
    <text v-if="step < 3" x="799" y="397" text-anchor="middle" class="plan-var" style="font-size:18px">知识检索.result</text>
    <text v-else x="886" y="476" text-anchor="middle" class="accent heavy" style="font-size:17px">ELSE 非空</text>
    <text x="1069" y="476" text-anchor="middle" class="plan-var" style="font-size:18px">LLM.text</text>

    <!-- ==================== LOWER LANE: MUTUALLY EXCLUSIVE SHORT-EXIT BRANCHES ==================== -->
    <!-- Router branches (step >= 1): 意图分类 -> 2 countable terminal capsules -->
    <g v-if="step >= 1">
      <!-- Vertical drop + 2 rounded branches -->
      <FlowArrow :points="[[277, 452], [277, 610], [399, 610]]"
                 :color="step === 1 ? 'var(--blue)' : 'var(--line)'" :weight="step === 1 ? 3 : 2.5"/>
      <FlowArrow :points="[[277, 530], [399, 530]]"
                 :color="step === 1 ? 'var(--blue)' : 'var(--line)'" :weight="step === 1 ? 3 : 2.5"/>
      <circle cx="277" cy="530" r="4" :fill="step === 1 ? 'var(--blue)' : 'var(--line)'"/>
      <g v-for="([condition, result], i) in [['用法', '介绍用法'], ['代办或超范围', '说明权限边界']]"
         :key="condition" :transform="`translate(0 ${530 + i * 80})`">
        <text x="340" y="-12" text-anchor="middle" style="font-size:17px"
              :class="step === 1 ? 'accent heavy' : 'hint'">{{ condition }}</text>
        <rect x="406" y="-22" width="218" height="44" rx="22"
              :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === 1 ? 2.2 : 1.6"/>
        <text x="515" y="7" text-anchor="middle" style="font-size:18px"
              :class="step === 1 ? 'accent heavy' : 'heavy'">直接回复 · {{ result }}</text>
      </g>

      <text x="64" y="542" class="heavy" style="font-size:19px">分支互斥</text>
      <text x="64" y="576" class="hint" style="font-size:18px">这两类请求都跳过</text>
      <text x="64" y="606" class="hint" style="font-size:18px">检索和回答模型</text>
    </g>

    <!-- Gate branch (step === 3): 条件分支 -> 1 countable terminal capsule -->
    <g v-if="step === 3">
      <FlowArrow :points="[[799, 452], [799, 530], [943, 530]]" color="var(--blue)" :weight="3.5" :head="14"/>
      <text x="872" y="518" text-anchor="middle" class="accent heavy" style="font-size:17px">IF 空数组 []</text>
      <rect x="950" y="508" width="208" height="44" rx="22" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
      <text x="1054" y="537" text-anchor="middle" class="accent heavy" style="font-size:18px">直接回复 · 空列表</text>

      <text x="799" y="603" class="heavy" style="font-size:20px">分类和改写已执行，跳过回答模型。</text>
    </g>

    <!-- ==================== STEP-SPECIFIC CONTEXT CALLOUTS (OPEN SPACE) ==================== -->
    <g v-if="step === 0">
      <rect x="64" y="498" width="5" height="72" rx="2.5" fill="var(--blue)"/>
      <text x="84" y="526" style="font-size:21px">原问同时进入检索与回答节点，直接回复读取 <tspan class="plan-var">LLM.text</tspan>。</text>
      <text x="84" y="562" class="heavy" style="font-size:21px">首条验收证据：申请入口与表一第 2 行一致。</text>
    </g>

    <g v-if="step === 2">
      <rect x="674" y="496" width="4" height="72" rx="2" fill="var(--blue)"/>
      <text x="692" y="524" class="heavy accent" style="font-size:20px">改写仅补全有历史依据的条件</text>
      <text x="692" y="558" class="hint" style="font-size:18.5px">回答模型同时读取原问、改写句和片段，用原问核对改写。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .plan-var { font-family: Consolas, monospace; font-weight: 650; }
</style>
