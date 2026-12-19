<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed, useId } from 'vue'

const { $clicks: step } = useSlideContext()
const tip = 'loan-path-' + useId()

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

const stages = [
  { tag: '① 4 节点·3 线', req: '单轮规则问答', runs: 'V01', x: 64, w: 222 },
  { tag: '② 7 节点·6 线', req: '用法与代办分流', runs: 'V02–V04', x: 298, w: 244 },
  { tag: '③ 8 节点·7 线', req: '多轮追问改写', runs: 'V05–V10', x: 554, w: 226 },
  { tag: '④ 10 节点·9 线', req: '空列表先判空', runs: 'V11–V13', x: 792, w: 240 },
]

const counts = ['4 节点 · 3 线', '7 节点 · 6 线', '8 节点 · 7 线', '10 节点 · 9 线']

const findings = [
  'V01　4 节点最小链无改写节点：sys.query 直入检索与回答端，直接回复读取 LLM.text。',
  'V02–V04　7 节点引入意图分类器与两条互斥短出口，仅规则查询进入知识检索。',
  'V05–V10　8 节点检索改读 查询改写.text；两处 LLM 开启记忆，回答端同收原问、改写句与候选。',
  'V11–V13　10 节点共 9 条执行连线；空数组 IF 仅跳过回答 LLM（前置分类与改写仍可已执行）。',
]

function nodeSub(n) {
  if (n.id === 'llm') return step.value >= 2 ? 'LLM · 有记忆' : '原问＋检索证据'
  return n.sub || ''
}
</script>

<template>
  <p class="scope">Chatflow · 本机预览</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="四、七、八、十节点 Chatflow 的稳定拓扑演进，区分实线控制流、互斥短出口与虚线核心变量数据流">
    <title>智能问答工作流四至十节点递进式架构</title>
    <desc>按需求依次从四节点扩展至七、八、十节点：实线表示控制流与互斥分支，顶部三轨虚线表示 sys.query、查询改写.text 与 知识检索.result 跨节点变量读取，端点胶囊使全部节点可直观计数。</desc>
    <defs>
      <marker v-for="(fill, i) in ['#141923', '#66758A', '#0033FF']" :id="tip + i" :key="i" markerUnits="userSpaceOnUse"
              markerWidth="11" markerHeight="10" refX="10" refY="5" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" :fill="fill"/>
      </marker>
    </defs>

    <!-- ==================== D05-STYLE PROGRESSIVE REQUIREMENT STRIP ==================== -->
    <g>
      <g v-for="(s, idx) in stages.slice(0, step + 1)" :key="s.tag">
        <rect :x="s.x" y="156" :width="s.w" height="36" rx="18"
              :fill="idx === step ? 'var(--tint)' : '#F8FAFC'"
              :stroke="idx === step ? 'var(--blue)' : '#CFD7E2'"
              :stroke-width="idx === step ? 1.8 : 1.2"/>
        <text :x="s.x + s.w / 2" y="180" text-anchor="middle" style="font-size:17px"
              :class="idx === step ? 'accent heavy' : 'hint'">
          {{ s.req }} · {{ s.runs }}
        </text>
      </g>
      <text x="1216" y="183" text-anchor="end" class="accent heavy" style="font-size:23px; font-family:var(--digits)">
        {{ counts[step] }}
      </text>
    </g>

    <!-- ==================== COMPACT VISUAL GRAMMAR LEGEND ==================== -->
    <g transform="translate(64 216)">
      <path d="M0 -6H32" stroke="#141923" stroke-width="2.4" fill="none" :marker-end="`url(#${tip}0)`"/>
      <text x="42" class="source" style="font-size:17.5px">控制流（实线 · 分支互斥）</text>

      <path d="M276 -6H308" stroke="#66758A" stroke-width="2" stroke-dasharray="6 4" fill="none" :marker-end="`url(#${tip}1)`"/>
      <text x="318" class="source" style="font-size:17.5px">核心数据流（虚线 · 变量读取）</text>

      <rect x="594" y="-20" width="84" height="24" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="636" y="-3" text-anchor="middle" class="plan-var" style="font-size:15px; fill:#141923">var.field</text>
      <text x="688" class="source" style="font-size:17.5px">关键数据对象</text>

      <rect x="818" y="-20" width="44" height="24" rx="12" fill="#F8FAFC" stroke="#66758A" stroke-width="1.5"/>
      <text x="872" class="source" style="font-size:17.5px">输入 / 直接回复端点</text>
    </g>

    <!-- ==================== UPPER LANE: DEDICATED 3-TRACK DATA BUS ==================== -->
    <!-- Track 1 (outermost, y=256): sys.query -> 回答 LLM (x=1008) -->
    <g>
      <path d="M120 374V266Q120 256 130 256H998Q1008 256 1008 266V371"
            stroke="#66758A" stroke-width="2" stroke-dasharray="6 5" fill="none" :marker-end="`url(#${tip}1)`"/>
      <rect x="428" y="242" width="290" height="28" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="573" y="262" text-anchor="middle" style="font-size:17px">
        <tspan class="plan-var">sys.query</tspan><tspan class="hint" style="font-size:16.5px">　原始问题 → 回答端</tspan>
      </text>
    </g>

    <!-- Track 2 (middle, y=296, step >= 2): 查询改写.text -> 知识检索 (x=606) & 回答 LLM (x=974) -->
    <g v-if="step >= 2">
      <path d="M451 374V306Q451 296 461 296H964Q974 296 974 306V371"
            :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 2 ? 2.6 : 2" stroke-dasharray="6 5" fill="none"
            :marker-end="`url(#${tip}${step === 2 ? 2 : 1})`"/>
      <!-- Downward tap into 知识检索 (x=606) proving 查询改写.text feeds retrieval too -->
      <path d="M606 296V371"
            :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 2 ? 2.4 : 1.8" stroke-dasharray="5 4" fill="none"
            :marker-end="`url(#${tip}${step === 2 ? 2 : 1})`"/>
      <rect x="642" y="282" width="302" height="28" rx="6"
            :fill="step === 2 ? 'var(--tint)' : '#F1F5F9'"
            :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
      <text x="793" y="302" text-anchor="middle" style="font-size:17px" :class="{ accent: step === 2 }">
        <tspan class="plan-var">查询改写.text</tspan><tspan :class="step === 2 ? 'accent' : 'hint'" style="font-size:16px">　检索与回答共用</tspan>
      </text>
    </g>

    <!-- Track 3 (innermost, y=336, step === 3): 知识检索.result -> 回答 LLM Context (x=940) -->
    <g v-if="step === 3">
      <path d="M646 374V346Q646 336 656 336H930Q940 336 940 346V371"
            stroke="var(--blue)" stroke-width="2.6" stroke-dasharray="6 4" fill="none" :marker-end="`url(#${tip}2)`"/>
      <rect x="676" y="322" width="244" height="28" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="798" y="342" text-anchor="middle" class="accent" style="font-size:17px">
        <tspan class="plan-var">知识检索.result</tspan><tspan style="font-size:16px"> → Context</tspan>
      </text>
    </g>

    <!-- ==================== MAIN TRUNK LANE (y=374..448) ==================== -->
    <!-- Solid control-flow edges between adjacent active trunk nodes -->
    <g v-for="(node, i) in activeTrunk" :key="'edge-' + node.id">
      <path v-if="i > 0"
            :d="`M${activeTrunk[i - 1].x + activeTrunk[i - 1].w} 411H${node.x - 2}`"
            :stroke="node.phase === step ? 'var(--blue)' : '#141923'"
            :stroke-width="node.phase === step ? 2.8 : 2.3"
            fill="none" :marker-end="`url(#${tip}${node.phase === step ? 2 : 0})`"/>
    </g>

    <!-- Main trunk node shapes (capsules for terminals, cards for processing/gates) -->
    <g v-for="node in activeTrunk" :key="node.id">
      <rect :x="node.x" y="374" :width="node.w" height="74"
            :rx="node.kind === 'terminal' ? 37 : 10"
            :fill="node.phase === step ? 'var(--tint)' : (node.kind === 'terminal' ? '#F8FAFC' : 'var(--paper)')"
            :stroke="node.phase === step ? 'var(--blue)' : (node.kind === 'gate' ? '#485568' : '#66758A')"
            :stroke-width="node.phase === step ? 2.4 : 1.8"/>

      <!-- Crisp top accent stripe on gate nodes (意图分类 / 条件分支) -->
      <rect v-if="node.kind === 'gate'" :x="node.x + 20" y="374" :width="node.w - 40" height="4" rx="2"
            :fill="node.phase === step ? 'var(--blue)' : '#66758A'"/>

      <!-- Node primary label & role sub-tag -->
      <text :x="node.cx" :y="node.kind === 'terminal' ? 419 : 407" text-anchor="middle" class="heavy"
            :class="{ accent: node.phase === step }" style="font-size:20.5px">{{ node.label }}</text>
      <text v-if="node.kind !== 'terminal'" :x="node.cx" y="434" text-anchor="middle"
            :class="node.phase === step ? 'accent' : 'hint'" style="font-size:15.5px">{{ nodeSub(node) }}</text>
    </g>

    <!-- ==================== INLINE EDGE CONDITION & VARIABLE BADGES ==================== -->
    <!-- Step 0: sys.query on span n0 -> n3 -->
    <g v-if="step === 0">
      <rect x="286" y="370" width="166" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="369" y="390" text-anchor="middle" style="font-size:16.5px">
        <tspan class="plan-var">sys.query</tspan><tspan class="hint" style="font-size:15.5px"> 检索</tspan>
      </text>
    </g>

    <!-- Step 1: 规则查询 + sys.query on span n1 -> n3 -->
    <g v-if="step === 1">
      <rect x="352" y="370" width="198" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="451" y="390" text-anchor="middle" style="font-size:16.5px">
        <tspan class="heavy">规则查询</tspan> · <tspan class="plan-var">sys.query</tspan>
      </text>
    </g>

    <!-- Step >= 2: 规则查询 on n1 -> n2 -->
    <g v-if="step >= 2">
      <text x="364" y="365" text-anchor="middle" class="hint" style="font-size:16.5px; font-weight:600">规则查询</text>
    </g>

    <!-- Step < 3: 知识检索.result on span n3 -> n5 -->
    <g v-if="step < 3">
      <rect x="710" y="370" width="178" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="799" y="390" text-anchor="middle" class="plan-var" style="font-size:16.5px">知识检索.result</text>
    </g>

    <!-- Step 3: result 判空 & 非空 (ELSE) cleanly below trunk -->
    <g v-if="step === 3">
      <text x="712" y="468" text-anchor="middle" class="hint" style="font-size:16px">
        判空 <tspan class="plan-var">result</tspan>
      </text>
      <rect x="838" y="452" width="96" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="886" y="470" text-anchor="middle" class="accent heavy" style="font-size:15.5px">非空 ELSE</text>
    </g>

    <!-- All steps: LLM.text badge cleanly below n5 -> n6 -->
    <g>
      <path d="M1069 414V450" stroke="#66758A" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>
      <rect x="1018" y="451" width="102" height="26" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="1069" y="470" text-anchor="middle" class="plan-var" style="font-size:16px">LLM.text</text>
    </g>

    <!-- ==================== LOWER LANE: MUTUALLY EXCLUSIVE SHORT-EXIT BRANCHES ==================== -->
    <!-- Router branches (step >= 1): 意图分类 -> 2 countable terminal capsules -->
    <g v-if="step >= 1">
      <!-- Vertical drop + 2 rounded branches -->
      <path d="M277 448V494Q277 504 287 504H402"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.6 : 2" fill="none"
            :marker-end="`url(#${tip}${step === 1 ? 2 : 1})`"/>
      <path d="M277 488V556Q277 566 287 566H402"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.6 : 2" fill="none"
            :marker-end="`url(#${tip}${step === 1 ? 2 : 1})`"/>

      <!-- Branch condition labels -->
      <text x="340" y="494" text-anchor="middle" style="font-size:17px"
            :class="step === 1 ? 'accent heavy' : 'hint'">用法</text>
      <text x="340" y="556" text-anchor="middle" style="font-size:16.5px"
            :class="step === 1 ? 'accent heavy' : 'hint'">代办 / 超范围</text>

      <!-- Short-exit capsule 1 -->
      <rect x="406" y="483" width="178" height="42" rx="21"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <text x="495" y="510" text-anchor="middle" style="font-size:18.5px"
            :class="step === 1 ? 'accent heavy' : 'heavy'">直接回复 · 用法</text>

      <!-- Short-exit capsule 2 -->
      <rect x="406" y="545" width="214" height="42" rx="21"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <text x="513" y="572" text-anchor="middle" style="font-size:18.5px"
            :class="step === 1 ? 'accent heavy' : 'heavy'">直接回复 · 权限边界</text>

      <!-- Subtle left annotation reinforcing P30 short-circuit savings -->
      <text x="64" y="516" :class="step === 1 ? 'accent heavy' : 'hint'" style="font-size:18px; font-weight:650">两条互斥短出口</text>
      <text x="64" y="544" class="hint" style="font-size:17px">检索前直接终止</text>
      <text x="64" y="570" class="hint" style="font-size:17px">省去检索与回答 LLM</text>
    </g>

    <!-- Gate branch (step === 3): 条件分支 -> 1 countable terminal capsule -->
    <g v-if="step === 3">
      <path d="M799 448V516Q799 526 809 526H946"
            stroke="var(--blue)" stroke-width="2.8" fill="none" :marker-end="`url(#${tip}2)`"/>
      <text x="872" y="515" text-anchor="middle" class="accent heavy" style="font-size:17px">IF 空数组 []</text>

      <rect x="950" y="505" width="208" height="42" rx="21" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
      <text x="1054" y="532" text-anchor="middle" class="accent heavy" style="font-size:18.5px">直接回复 · 空列表</text>

      <text x="799" y="576" class="hint" style="font-size:17px">
        仅跳过回答 LLM（前置分类与改写仍可已执行）
      </text>
    </g>

    <!-- ==================== STEP-SPECIFIC CONTEXT CALLOUTS (OPEN SPACE) ==================== -->
    <g v-if="step === 0">
      <rect x="64" y="498" width="5" height="72" rx="2.5" fill="var(--blue)"/>
      <text x="84" y="526" style="font-size:21px">4 节点最小链没有改写节点：原问同时作为检索输入与回答端输入，直接回复读取 <tspan class="plan-var">LLM.text</tspan>。</text>
      <text x="84" y="562" class="heavy" style="font-size:21px">首条验收证据：申请入口与表一第 2 行一致。</text>
    </g>

    <g v-if="step === 2">
      <rect x="674" y="496" width="4" height="72" rx="2" fill="var(--blue)"/>
      <text x="692" y="524" class="heavy accent" style="font-size:20px">改写仅补全有历史依据的条件</text>
      <text x="692" y="558" class="hint" style="font-size:18.5px">回答 LLM 同收原问、改写句与片段；保留原问以核对改写偏差。</text>
    </g>

    <!-- ==================== BOTTOM EVIDENCE FOOTER ==================== -->
    <line x1="64" y1="612" x2="1216" y2="612" stroke="#DCE3EE" stroke-width="1.4"/>
    <text v-if="step === 3" x="64" y="640" class="source" style="font-size:17.5px">
      四项核心数据对象：<tspan class="plan-var">sys.query</tspan>（原问）｜ <tspan class="plan-var">查询改写.text</tspan>（改写句）｜ <tspan class="plan-var">知识检索.result</tspan>（候选）｜ <tspan class="plan-var">LLM.text</tspan>（答复）
    </text>
    <text x="64" :y="step === 3 ? 676 : 664" style="font-size:22px" class="heavy">{{ findings[step] }}</text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .plan-var { font-family: Consolas, monospace; font-weight: 650; }
</style>
