<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed, useId } from 'vue'

const { $clicks: step } = useSlideContext()
const tip = 'loan-path-' + useId()

// Fixed-coordinate trunk slots (D05/D03 stable topology: nodes never jump across steps)
const trunkNodes = [
  { id: 'input', label: '用户输入', phase: 0, kind: 'terminal', x: 64, w: 112 },
  { id: 'router', label: '意图分类', sub: '分类模型', phase: 1, kind: 'gate', x: 222, w: 116 },
  { id: 'rewrite', label: '查询改写', sub: 'LLM · 有记忆', phase: 2, kind: 'llm', x: 398, w: 116 },
  { id: 'kb', label: '知识检索', sub: '单库检索 · Top K', phase: 0, kind: 'kb', x: 574, w: 116 },
  { id: 'cond', label: '条件分支', sub: 'IF / ELSE', phase: 3, kind: 'gate', x: 750, w: 116 },
  { id: 'llm', label: '回答 LLM', sub: 'LLM', phase: 0, kind: 'llm', x: 926, w: 116 },
  { id: 'reply', label: '直接回复', phase: 0, kind: 'terminal', x: 1102, w: 114 },
].map(n => ({ ...n, cx: n.x + n.w / 2 }))

const activeTrunk = computed(() => trunkNodes.filter(n => n.phase <= step.value))

const stages = [
  { tag: '① 4 节点·3 线', req: '单轮规则问答', runs: 'V01', x: 64, w: 222 },
  { tag: '② 7 节点·6 线', req: '拦截用法与代办', runs: 'V02–V04', x: 298, w: 236 },
  { tag: '③ 8 节点·7 线', req: '多轮追问改写', runs: 'V05–V10', x: 546, w: 224 },
  { tag: '④ 10 节点·9 线', req: '空列表先判空', runs: 'V11–V13', x: 782, w: 242 },
]

const counts = ['4 节点 · 3 线', '7 节点 · 6 线', '8 节点 · 7 线', '10 节点 · 9 线']

const findings = [
  'V01　4 节点最小链无改写节点：sys.query 直入检索与回答端，直接回复读取 LLM.text。',
  'V02–V04　7 节点引入意图分类器与两条互斥短出口，仅规则查询进入知识检索。',
  'V05–V10　8 节点检索改读 查询改写.text；两处 LLM 开启记忆，回答端同收原问、改写句与候选。',
  'V11–V13　10 节点共 9 条执行连线；空数组 IF 仅跳过回答 LLM（前置分类与改写仍可已执行）。',
]

function nodeSub(n) {
  if (n.id === 'llm') return step.value >= 2 ? 'LLM · 有记忆' : '单轮生成'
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
        <rect :x="s.x" y="158" :width="s.w" height="36" rx="18"
              :fill="idx === step ? 'var(--tint)' : '#F8FAFC'"
              :stroke="idx === step ? 'var(--blue)' : '#CFD7E2'"
              :stroke-width="idx === step ? 1.8 : 1.2"/>
        <text :x="s.x + s.w / 2" y="182" text-anchor="middle" style="font-size:16.5px"
              :class="idx === step ? 'accent heavy' : 'hint'">
          {{ s.req }} · {{ s.runs }}
        </text>
      </g>
      <text x="1216" y="184" text-anchor="end" class="accent heavy" style="font-size:23px; font-family:var(--digits)">
        {{ counts[step] }}
      </text>
    </g>

    <!-- ==================== COMPACT VISUAL GRAMMAR LEGEND ==================== -->
    <g transform="translate(64 218)">
      <path d="M0 -6H32" stroke="#141923" stroke-width="2.4" fill="none" :marker-end="`url(#${tip}0)`"/>
      <text x="42" class="source" style="font-size:16.5px">控制流（实线 · 分支互斥）</text>

      <path d="M268 -6H300" stroke="#66758A" stroke-width="2" stroke-dasharray="6 4" fill="none" :marker-end="`url(#${tip}1)`"/>
      <text x="310" class="source" style="font-size:16.5px">核心数据流（虚线 · 变量读取）</text>

      <rect x="572" y="-19" width="76" height="22" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="610" y="-3" text-anchor="middle" class="plan-var" style="font-size:14px; fill:#141923">var.field</text>
      <text x="658" class="source" style="font-size:16.5px">关键数据对象</text>

      <rect x="786" y="-19" width="44" height="22" rx="11" fill="#F8FAFC" stroke="#66758A" stroke-width="1.5"/>
      <text x="840" class="source" style="font-size:16.5px">输入 / 直接回复端点</text>
    </g>

    <!-- ==================== UPPER LANE: DEDICATED 3-TRACK DATA BUS ==================== -->
    <!-- Track 1 (outermost, y=258): sys.query -> 回答 LLM (x=1016) -->
    <g>
      <path d="M120 376V268Q120 258 130 258H1006Q1016 258 1016 268V373"
            stroke="#66758A" stroke-width="2" stroke-dasharray="6 5" fill="none" :marker-end="`url(#${tip}1)`"/>
      <rect x="440" y="245" width="268" height="26" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="574" y="263" text-anchor="middle" style="font-size:16px">
        <tspan class="plan-var">sys.query</tspan><tspan class="hint" style="font-size:15.5px">　原始问题 → 回答端</tspan>
      </text>
    </g>

    <!-- Track 2 (middle, y=298, step >= 2): 查询改写.text -> 知识检索 (x=612) & 回答 LLM (x=984) -->
    <g v-if="step >= 2">
      <path d="M456 376V308Q456 298 466 298H974Q984 298 984 308V373"
            :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 2 ? 2.6 : 2" stroke-dasharray="6 5" fill="none"
            :marker-end="`url(#${tip}${step === 2 ? 2 : 1})`"/>
      <!-- Downward tap into 知识检索 (x=612) proving 查询改写.text feeds retrieval too -->
      <path d="M612 298V373"
            :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 2 ? 2.4 : 1.8" stroke-dasharray="5 4" fill="none"
            :marker-end="`url(#${tip}${step === 2 ? 2 : 1})`"/>
      <rect x="652" y="285" width="286" height="26" rx="6"
            :fill="step === 2 ? 'var(--tint)' : '#F1F5F9'"
            :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
      <text x="795" y="303" text-anchor="middle" style="font-size:16px" :class="{ accent: step === 2 }">
        <tspan class="plan-var">查询改写.text</tspan><tspan :class="step === 2 ? 'accent' : 'hint'" style="font-size:15px">　检索与回答共用</tspan>
      </text>
    </g>

    <!-- Track 3 (innermost, y=338, step === 3): 知识检索.result -> 回答 LLM Context (x=952) -->
    <g v-if="step === 3">
      <path d="M652 376V348Q652 338 662 338H942Q952 338 952 348V373"
            stroke="var(--blue)" stroke-width="2.6" stroke-dasharray="6 4" fill="none" :marker-end="`url(#${tip}2)`"/>
      <rect x="688" y="325" width="228" height="26" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="802" y="343" text-anchor="middle" class="accent" style="font-size:16px">
        <tspan class="plan-var">知识检索.result</tspan><tspan style="font-size:15px"> → Context</tspan>
      </text>
    </g>

    <!-- ==================== MAIN TRUNK LANE (y=376..446) ==================== -->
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
      <rect :x="node.x" y="376" :width="node.w" height="70"
            :rx="node.kind === 'terminal' ? 35 : 10"
            :fill="node.phase === step ? 'var(--tint)' : (node.kind === 'terminal' ? '#F8FAFC' : 'var(--paper)')"
            :stroke="node.phase === step ? 'var(--blue)' : (node.kind === 'gate' ? '#485568' : '#66758A')"
            :stroke-width="node.phase === step ? 2.4 : 1.8"/>

      <!-- Crisp top accent stripe on gate nodes (意图分类 / 条件分支) -->
      <rect v-if="node.kind === 'gate'" :x="node.x + 18" y="376" :width="node.w - 36" height="4" rx="2"
            :fill="node.phase === step ? 'var(--blue)' : '#66758A'"/>

      <!-- Node primary label & role sub-tag -->
      <text :x="node.cx" :y="node.kind === 'terminal' ? 418 : 408" text-anchor="middle" class="heavy"
            :class="{ accent: node.phase === step }" style="font-size:20px">{{ node.label }}</text>
      <text v-if="node.kind !== 'terminal'" :x="node.cx" y="432" text-anchor="middle"
            :class="node.phase === step ? 'accent' : 'hint'" style="font-size:13.5px">{{ nodeSub(node) }}</text>
    </g>

    <!-- ==================== INLINE EDGE CONDITION & VARIABLE BADGES ==================== -->
    <!-- Step 0: sys.query on span n0 -> n3 -->
    <g v-if="step === 0">
      <rect x="296" y="372" width="158" height="26" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="375" y="390" text-anchor="middle" style="font-size:15.5px">
        <tspan class="plan-var">sys.query</tspan><tspan class="hint" style="font-size:14.5px"> 检索</tspan>
      </text>
    </g>

    <!-- Step 1: 规则查询 + sys.query on span n1 -> n3 -->
    <g v-if="step === 1">
      <rect x="364" y="372" width="184" height="26" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="456" y="390" text-anchor="middle" style="font-size:15.5px">
        <tspan class="heavy">规则查询</tspan> · <tspan class="plan-var">sys.query</tspan>
      </text>
    </g>

    <!-- Step >= 2: 规则查询 on n1 -> n2 -->
    <g v-if="step >= 2">
      <text x="368" y="366" text-anchor="middle" class="hint" style="font-size:15.5px; font-weight:600">规则查询</text>
    </g>

    <!-- Step < 3: 知识检索.result on span n3 -> n5 -->
    <g v-if="step < 3">
      <rect x="724" y="372" width="168" height="26" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="808" y="390" text-anchor="middle" class="plan-var" style="font-size:15.5px">知识检索.result</text>
    </g>

    <!-- Step 3: result 判空 & 非空 (ELSE) cleanly below trunk -->
    <g v-if="step === 3">
      <text x="720" y="466" text-anchor="middle" class="hint" style="font-size:15px">
        判空 <tspan class="plan-var">result</tspan>
      </text>
      <rect x="850" y="451" width="92" height="24" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="896" y="468" text-anchor="middle" class="accent heavy" style="font-size:14.5px">非空 ELSE</text>
    </g>

    <!-- All steps: LLM.text badge cleanly below n5 -> n6 -->
    <g>
      <path d="M1072 414V448" stroke="#66758A" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>
      <rect x="1024" y="450" width="96" height="25" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="1072" y="468" text-anchor="middle" class="plan-var" style="font-size:15px">LLM.text</text>
    </g>

    <!-- ==================== LOWER LANE: MUTUALLY EXCLUSIVE SHORT-EXIT BRANCHES ==================== -->
    <!-- Router branches (step >= 1): 意图分类 -> 2 countable terminal capsules -->
    <g v-if="step >= 1">
      <!-- Vertical drop + 2 rounded branches -->
      <path d="M280 446V492Q280 502 290 502H402"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.6 : 2" fill="none"
            :marker-end="`url(#${tip}${step === 1 ? 2 : 1})`"/>
      <path d="M280 486V554Q280 564 290 564H402"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.6 : 2" fill="none"
            :marker-end="`url(#${tip}${step === 1 ? 2 : 1})`"/>

      <!-- Branch condition labels -->
      <text x="342" y="493" text-anchor="middle" style="font-size:16px"
            :class="step === 1 ? 'accent heavy' : 'hint'">用法</text>
      <text x="342" y="555" text-anchor="middle" style="font-size:15.5px"
            :class="step === 1 ? 'accent heavy' : 'hint'">代办 / 超范围</text>

      <!-- Short-exit capsule 1 -->
      <rect x="406" y="481" width="176" height="42" rx="21"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <text x="494" y="508" text-anchor="middle" style="font-size:18px"
            :class="step === 1 ? 'accent heavy' : 'heavy'">直接回复 · 用法</text>

      <!-- Short-exit capsule 2 -->
      <rect x="406" y="543" width="212" height="42" rx="21"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <text x="512" y="570" text-anchor="middle" style="font-size:18px"
            :class="step === 1 ? 'accent heavy' : 'heavy'">直接回复 · 权限边界</text>

      <!-- Subtle left annotation reinforcing P30 short-circuit savings -->
      <text x="64" y="516" :class="step === 1 ? 'accent heavy' : 'hint'" style="font-size:17px; font-weight:650">两条互斥短出口</text>
      <text x="64" y="544" class="hint" style="font-size:16px">检索前直接终止</text>
      <text x="64" y="569" class="hint" style="font-size:16px">省去检索与回答 LLM</text>
    </g>

    <!-- Gate branch (step === 3): 条件分支 -> 1 countable terminal capsule -->
    <g v-if="step === 3">
      <path d="M808 446V514Q808 524 818 524H948"
            stroke="var(--blue)" stroke-width="2.8" fill="none" :marker-end="`url(#${tip}2)`"/>
      <text x="878" y="514" text-anchor="middle" class="accent heavy" style="font-size:16px">IF 空数组 []</text>

      <rect x="952" y="503" width="204" height="42" rx="21" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
      <text x="1054" y="530" text-anchor="middle" class="accent heavy" style="font-size:18px">直接回复 · 空列表</text>

      <text x="808" y="574" class="hint" style="font-size:16px">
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
      <rect x="674" y="496" width="4" height="70" rx="2" fill="var(--blue)"/>
      <text x="692" y="524" class="heavy accent" style="font-size:20px">改写仅补全有历史依据的条件</text>
      <text x="692" y="556" class="hint" style="font-size:18px">回答 LLM 同时保留原问、改写句与检索片段，避免改写漂移。</text>
    </g>

    <!-- ==================== BOTTOM EVIDENCE FOOTER ==================== -->
    <line x1="64" y1="612" x2="1216" y2="612" stroke="#DCE3EE" stroke-width="1.4"/>
    <text v-if="step === 3" x="64" y="640" class="source" style="font-size:16.5px">
      四项核心数据对象：<tspan class="plan-var">sys.query</tspan>（原问）｜ <tspan class="plan-var">查询改写.text</tspan>（改写句）｜ <tspan class="plan-var">知识检索.result</tspan>（候选）｜ <tspan class="plan-var">LLM.text</tspan>（答复）
    </text>
    <text x="64" :y="step === 3 ? 676 : 664" style="font-size:22px" class="heavy">{{ findings[step] }}</text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .plan-var { font-family: Consolas, monospace; font-weight: 650; }
</style>
