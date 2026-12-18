<script setup>
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const unit = 84

// With q = (1, 0), the cosine is the horizontal component divided by the length.
// The SVG origin is translated to (134, 582) and positive y points up the grid.
const candidates = [
  { id: '甲', x: 4, y: 3, radius: 116, labelX: 351, labelY: -8 },
  { id: '乙', x: 3, y: 4, radius: 184, labelX: 252, labelY: -12 },
].map(v => {
  const { x, y, radius: r } = v
  const length = Math.hypot(x, y)
  const angle = -Math.atan2(y, x) * 180 / Math.PI
  return {
    ...v, length, angle,
    arc: `M${r} 0 A${r} ${r} 0 0 0 ${r * x / length} ${-r * y / length}`,
  }
})
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="比较查询与两个候选片段的方向">
    <title>问题和片段各用一个向量表示</title>
    <desc>查询 q 指向右侧。甲和乙从同一原点出发，横纵轴以相同的刻度表示距离。</desc>
    <text x="64" y="184" class="heavy" style="font-size: 27px">{{ question }}</text>
    <g transform="translate(134 582)">
      <g v-for="n in 4" :key="n">
        <path class="fine" :d="`M${n * unit} -368V0 M0 ${-n * unit}H385`"/>
        <text class="hint" :x="n * unit" y="34" text-anchor="middle">{{ n }}</text>
        <text class="hint" x="-25" :y="7 - n * unit" text-anchor="end">{{ n }}</text>
      </g>
      <path d="M0 -363V0H415" class="line"/>
      <path d="M-6 -359L0 -372L6 -359Z M413 -6L426 0L413 6Z" fill="var(--line)"/>
      <text x="-29" y="32" class="hint">0</text>
      <text x="-38" y="-360" class="hint">y</text>
      <text x="438" y="8" class="hint">x</text>

      <g v-for="v in candidates" :key="v.id">
        <path :d="`M0 ${-unit * v.y}H${unit * v.x}V0`" class="line" stroke-dasharray="6 7"/>
        <g :class="{ closer: step === 1 && v.id === '甲' }" class="direction">
          <path :d="v.arc" fill="none" stroke="currentColor" stroke-width="2.8"/>
          <g :transform="`rotate(${v.angle})`">
            <path :d="`M0 0H${v.length * unit - 17}`" stroke="currentColor" stroke-width="5"/>
            <path :transform="`translate(${v.length * unit} 0)`" d="M0 0L-21 -9V9Z" fill="currentColor"/>
          </g>
          <text :x="v.labelX" :y="v.labelY - v.y * unit" class="heavy" style="font-size: 25px">
            {{ v.id }} ({{ v.x }}, {{ v.y }})
          </text>
        </g>
      </g>
      <path d="M0 0H69" stroke="var(--blue)" stroke-width="5"/>
      <path d="M84 0L66 -8V8Z" fill="var(--blue)"/>
      <circle r="5" fill="var(--ink)"/>
      <text x="67" y="-21" text-anchor="middle" class="accent heavy" style="font-size: 25px">q</text>
      <text x="0" y="68" style="font-size: 24px">查询 q = (1, 0)</text>
    </g>

    <g v-if="step === 0">
      <text x="658" y="284" style="font-size: 26px">Embedding 将文本映射为数值向量。</text>
      <text x="658" y="338" style="font-size: 25px">本例以二维教学向量示意（非实测向量）。</text>
      <text x="658" y="426" class="heavy" style="font-size: 28px">甲与乙中，哪支向量与 q 夹角更小？</text>
    </g>
    <g v-else>
      <text x="658" y="249" class="heavy" style="font-size: 25px">夹角越小，余弦相似度越高</text>
      <g class="math">
        <text x="658" y="328">cos θ =</text>
        <text x="886" y="302" text-anchor="middle">q · v</text>
        <path d="M790 314H982" stroke="var(--ink)" stroke-width="2.5"/>
        <text x="886" y="352" text-anchor="middle">‖q‖ ‖v‖</text>
      </g>
      <text x="658" y="410" style="font-size: 24px">q 的长度为 1，两个候选向量的长度均为 5。</text>
      <g v-for="(v, i) in candidates" :key="v.id" :transform="`translate(658 ${474 + i * 64})`">
        <g class="heavy" style="font-size: 31px">
          <text :class="{ accent: step === 1 && i === 0 }">{{ v.id }}</text>
          <text x="62" :class="{ accent: step === 1 && i === 0 }">
            {{ v.x }} / {{ v.length }} = {{ v.x / v.length }}
          </text>
        </g>
        <text v-if="step === 2" x="348" :class="{ 'accent heavy': v.id === '乙' }"
              style="font-size: 26px">{{ rules[v.id].brief }}</text>
      </g>
      <text v-if="step === 1" x="658" y="630" class="heavy" style="font-size: 27px">条件核对：已被预约的图书应适用哪条？</text>
      <text v-else x="658" y="613" class="heavy" style="font-size: 27px">
        甲的余弦相似度更高，<tspan x="658" dy="44">乙满足“已被预约”的业务条件。</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.direction { color: var(--ink); }
.direction.closer { color: var(--blue); }
.lecture .lesson-figure .direction text { fill: currentColor; }
.lecture .lesson-figure .math text { font: 35px "Cambria Math", "STIX Two Math", serif; }
</style>
