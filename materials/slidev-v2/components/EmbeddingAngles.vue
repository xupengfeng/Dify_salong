<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()

// Equal-scale 2D coordinate system: origin at (130, 568), 1 unit = 82 CSS px on both x and y axes.
// Pure SVG geometry — zero AI-generated coordinates, arcs, formulas, or numbers.
const unit = 82

const candidates = [
  {
    id: '甲',
    x: 4,
    y: 3,
    radius: 106,
    angleText: '≈ 36.87°',
    cosText: '0.8',
    labelX: 338,
    labelY: -242,
    arcLabelX: 145,
    arcLabelY: -34,
  },
  {
    id: '乙',
    x: 3,
    y: 4,
    radius: 194,
    angleText: '≈ 53.13°',
    cosText: '0.6',
    labelX: 256,
    labelY: -334,
    arcLabelX: 207,
    arcLabelY: -198,
  },
].map(v => {
  const { x, y, radius: r } = v
  const length = Math.hypot(x, y) // 5 for both (4,3) and (3,4)
  const endX = x * unit
  const endY = -y * unit
  return {
    ...v,
    length,
    endX,
    endY,
    arc: `M${r} 0 A${r} ${r} 0 0 0 ${(r * x / length).toFixed(2)} ${(-r * y / length).toFixed(2)}`,
  }
})

// Subtle equal-norm reference arc at radius = 5 * unit (NOT a unit circle; shows ||甲|| = ||乙|| = 5)
const normArc = `M${4 * unit} ${-3 * unit} A${5 * unit} ${5 * unit} 0 0 0 ${3 * unit} ${-4 * unit}`

// VS01 + VS04:
// step 0: both candidates strictly neutral (only q is blue)
// step 1: highlight 甲 (smaller angle / higher cosine)
// step 2: remove emphasis from 甲; emphasize business-applicable 乙 only
const isVectorFocused = id => (step.value === 1 && id === '甲') || (step.value === 2 && id === '乙')
const isVectorMuted = id => step.value === 2 && id === '甲'
</script>

<template>
  <!-- T02 persistent scope qualifier across ALL 3 reading states -->
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="等比例二维坐标系中查询向量 q 与候选向量甲、乙的夹角、余弦公式计算及业务条件核对">
    <title>Embedding 表示与余弦相似度</title>
    <desc v-if="step === 0">二维教学示例（非实测向量）：共用原点与等比例坐标轴，展示查询向量 q=(1,0) 与同等强调的候选向量甲(4,3)、乙(3,4)。</desc>
    <desc v-else-if="step === 1">展示余弦相似度公式与分量范数对应计算：甲为 4/5=0.8（约 36.87°），乙为 3/5=0.6（约 53.13°），甲方向更接近。</desc>
    <desc v-else>取消对甲的焦点强调并核对业务条件：甲为无人预约，乙为已被预约且满足本题前提，方向最相近不等同于业务适用。</desc>

    <DialogueAvatar speaker="user" x="64" y="144"/>
    <text x="116" y="174" class="heavy" style="font-size:25px">{{ question }}</text>

    <!-- ==================== LEFT PANEL: EQUAL-SCALE 2D VECTOR GEOMETRY ==================== -->
    <g transform="translate(130 568)">
      <!-- Uniform square grid (dx = dy = 82px) -->
      <g v-for="n in 4" :key="n">
        <path class="fine" :d="`M${n * unit} ${-4 * unit - 18}V0 M0 ${-n * unit}H${4 * unit + 28}`"/>
        <text class="hint" :x="n * unit" y="31" text-anchor="middle" style="font-size:19px">{{ n }}</text>
        <text class="hint" x="-22" :y="6 - n * unit" text-anchor="end" style="font-size:19px">{{ n }}</text>
      </g>

      <!-- Coordinate axes (exact equal scale; axes do NOT represent reservation/due attributes) -->
      <FlowArrow :points="[[0, 0], [0, -4 * unit - 38]]" :head="14"/>
      <FlowArrow :points="[[unit + 4, 0], [4 * unit + 62, 0]]" :head="14"/>
      <text x="-24" y="28" class="hint" style="font-size:19px">0</text>
      <text x="-30" :y="-4 * unit - 28" class="hint" style="font-size:19px">y</text>
      <text :x="4 * unit + 70" y="7" class="hint" style="font-size:19px">x</text>

      <!-- Subtle equal-radius arc showing ||甲|| = ||乙|| = 5 (explicitly NOT a unit circle) -->
      <path :d="normArc" fill="none" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4"/>

      <!-- Coordinate dashed projections (meeting exact tips) -->
      <g v-for="v in candidates" :key="'proj-' + v.id">
        <path :d="`M0 ${v.endY}H${v.endX}V0`" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5 6" fill="none"/>
      </g>

      <!-- Candidate vectors + exact angle arcs -->
      <g v-for="v in candidates" :key="v.id"
         :class="{ 'vec-focus': isVectorFocused(v.id), 'vec-muted': isVectorMuted(v.id) }"
         class="vec-group">
        <!-- Angle arc measured from q = (1, 0) -->
        <path :d="v.arc" fill="none" stroke="currentColor" :stroke-width="isVectorFocused(v.id) ? 3 : 2.2"/>
        <!-- The apex itself is the mathematical endpoint. -->
        <FlowArrow :points="[[0, 0], [v.endX, v.endY]]" :head="19" color="currentColor"
                   :weight="isVectorFocused(v.id) ? 5 : 4.2"/>
        <!-- Endpoint coordinate label -->
        <text :x="v.labelX" :y="v.labelY" class="heavy" style="font-size:22.5px">
          {{ v.id }} ({{ v.x }}, {{ v.y }})
        </text>
        <!-- Angle degree annotation in steps 1 & 2 (neutral pill backing to prevent crossing clutter) -->
        <g v-if="step >= 1">
          <rect :x="v.arcLabelX - 42" :y="v.arcLabelY - 16" width="84" height="24" rx="12" fill="#FFFFFF" opacity="0.94"/>
          <text :x="v.arcLabelX" :y="v.arcLabelY + 2" text-anchor="middle" style="font-size:16.5px" class="heavy">
            {{ v.angleText }}
          </text>
        </g>
      </g>

      <!-- Query vector q = (1, 0) — highlighted as reference direction -->
      <FlowArrow :points="[[0, 0], [unit, 0]]" :head="17" :weight="5"
                 :color="step === 0 ? 'var(--blue)' : 'var(--ink)'"/>
      <circle r="5" fill="var(--ink)"/>
      <text :x="unit - 10" y="-18" text-anchor="middle" :class="step === 0 ? 'accent heavy' : 'heavy'" style="font-size:23px">q</text>

      <!-- Bottom-left legend inside coordinate block -->
      <text x="0" y="68" style="font-size:20px" class="heavy">
        查询 q = (1, 0)　<tspan class="hint" style="font-weight:400; font-size:18px">横纵坐标等比例</tspan>
      </text>
    </g>

    <!-- ==================== RIGHT PANEL: STEP 0 — NEUTRAL GEOMETRIC QUESTION ==================== -->
    <g v-if="step === 0">
      <rect x="636" y="206" width="580" height="176" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.6"/>
      <text x="662" y="248" class="heavy" style="font-size:24px">Embedding 将文本映射为数值向量</text>
      <text x="662" y="292" style="font-size:20.5px">• 同原点出发，用夹角衡量查询与候选的方向接近度。</text>
      <text x="662" y="330" style="font-size:20.5px">• 两条候选模长均为 5，当前仅突出查询方向 q。</text>
      <text x="662" y="364" class="source" style="font-size:17.5px">说明：二维坐标轴不对应“预约”或“到期”等具体属性。</text>

      <rect x="636" y="406" width="580" height="148" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="662" y="464" class="heavy" style="font-size:26px">比较甲 (4, 3) 与乙 (3, 4)</text>
      <text x="662" y="516" class="accent heavy" style="font-size:26px">哪支向量与 q 的夹角更小？</text>
    </g>

    <!-- ==================== RIGHT PANEL: STEPS 1–2 — FORMULA, CALCULATION & BUSINESS CHECK ==================== -->
    <g v-else>
      <!-- Formula Box with explicit component/norm correspondence (D03 style) -->
      <rect x="636" y="206" width="580" height="144" rx="10" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.6"/>
      <text x="660" y="236" class="heavy" style="font-size:20px">夹角越小，余弦相似度越高</text>
      <text x="1194" y="236" text-anchor="end" class="source" style="font-size:16.5px">‖q‖ = 1，‖甲‖ = ‖乙‖ = 5</text>

      <g class="math-formula">
        <text x="666" y="302" style="font-size:32px">cos θ =</text>
        <text x="862" y="278" text-anchor="middle" style="font-size:30px">q · v</text>
        <path d="M786 290H938" stroke="#141923" stroke-width="2.2"/>
        <text x="862" y="324" text-anchor="middle" style="font-size:30px">‖q‖ ‖v‖</text>
      </g>

      <!-- Component & norm callout mapping -->
      <text x="965" y="276" class="hint" style="font-size:18px">内积　　　 1·x + 0·y = x</text>
      <text x="965" y="322" class="hint" style="font-size:18px">模长乘积　 1 × 5 = 5</text>

      <!-- Candidate Computation Cards: 甲 & 乙 -->
      <g v-for="(v, i) in candidates" :key="'calc-' + v.id" :transform="`translate(636 ${366 + i * 86})`">
        <rect x="0" y="0" width="580" height="72" rx="10"
              :fill="isVectorFocused(v.id) ? 'var(--tint)' : '#FFFFFF'"
              :stroke="isVectorFocused(v.id) ? 'var(--blue)' : '#CBD5E1'"
              :stroke-width="isVectorFocused(v.id) ? 2.2 : 1.5"/>

        <text x="20" y="32" class="heavy"
              :class="{ accent: isVectorFocused(v.id), hint: isVectorMuted(v.id) }"
              style="font-size:24px">{{ v.id }}</text>
        <text x="58" y="32" class="heavy"
              :class="{ accent: isVectorFocused(v.id), hint: isVectorMuted(v.id) }"
              style="font-size:22px">
          cos θ = {{ v.x }} / {{ v.length }} = {{ v.cosText }}
        </text>
        <text x="20" y="59" class="source" style="font-size:16.5px">
          分量 ({{ v.x }}, {{ v.y }}) · 夹角 {{ v.angleText }} · 表一第 {{ rules[v.id].row }} 行
        </text>

        <text x="556" y="42" text-anchor="end" style="font-size:19px"
              :class="isVectorFocused(v.id) ? 'accent heavy' : 'hint'">
          {{ step === 1 ? (v.id === '甲' ? '方向更接近 q' : '夹角较大') : (v.id === '甲' ? '无人预约（不适用）' : '已被预约（适用）') }}
        </text>
      </g>

      <text v-if="step === 1" x="636" y="603" class="accent heavy" style="font-size:24px">这本书已被预约，该选甲还是乙？</text>
      <g v-else>
        <text x="636" y="581" class="heavy" style="font-size:23px">甲与查询向量更相似。</text>
        <text x="636" y="625" class="accent heavy" style="font-size:25px">乙才符合“已被预约”的条件。</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.vec-group { color: var(--ink); }
.vec-group.vec-focus { color: var(--blue); }
.vec-group.vec-muted { color: #64748B; }
.lecture .lesson-figure .vec-group text { fill: currentColor; }
.lecture .lesson-figure .math-formula text { font-family: "Cambria Math", "STIX Two Math", Georgia, serif; fill: var(--ink); }
</style>
