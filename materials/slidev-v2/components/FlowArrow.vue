<script setup>
import { computed } from 'vue'

// Points run from the source to the visible tip, independent of stroke width or dash phase.
// Use line for routed paths. Block, outline and chevron are straight, two-point shapes.
const props = defineProps({
  points: { type: Array, required: true },
  kind: { type: String, default: 'line' },
  color: { type: String, default: 'var(--line)' },
  weight: { type: Number, default: 2.5 },
  head: { type: Number, default: 12 },
  dash: String,
})

function towards([x, y], [tx, ty], distance) {
  const length = Math.hypot(tx - x, ty - y)
  if (!length) return [x, y]
  const scale = distance / length
  return [x + (tx - x) * scale, y + (ty - y) * scale]
}

const shape = computed(() => {
  const { points, head, kind, weight, dash } = props
  const [x, y] = points.at(-1)
  const [px, py] = points.at(-2)
  const length = Math.hypot(x - px, y - py)
  const angle = Math.atan2(y - py, x - px) * 180 / Math.PI
  const transform = `translate(${x} ${y}) rotate(${angle})`
  const straight = points.length === 2 && !dash
  const h = Math.min(head, length * 0.8)

  if (straight && kind === 'chevron') {
    const notch = length * 0.56
    return { transform, tip: `M0 0L${-notch} ${-head}H${-length}L${notch - length} 0L${-length} ${head}H${-notch}Z` }
  }

  const wide = straight && (kind === 'block' || kind === 'outline')
  const half = wide ? h * 0.82 : h * 0.54
  // A solid straight arrow is one silhouette. No stroked line runs beneath its point.
  if (straight) {
    const stem = wide ? h * 0.36 : weight / 2
    return { transform, tip: `M0 0L${-h} ${-half}V${-stem}H${-length}V${stem}H${-h}V${half}Z` }
  }

  // Trace from the base backwards so even a dashed return starts with a full dash.
  const route = points.slice(0, -1).reverse()
  let from = towards([x, y], [px, py], h - 0.5)
  let shaft = `M${from}`
  for (let i = 0; i < route.length - 1; i++) {
    const corner = route[i], next = route[i + 1]
    const r = Math.min(8, Math.hypot(corner[0] - from[0], corner[1] - from[1]),
      Math.hypot(next[0] - corner[0], next[1] - corner[1]) / 2)
    const out = towards(corner, next, r)
    shaft += `L${towards(corner, from, r)}Q${corner} ${out}`
    from = out
  }
  return { transform, shaft: shaft + 'L' + points[0], tip: `M0 0L${-h} ${-half}V${half}Z` }
})
</script>

<template>
  <g aria-hidden="true" class="flow-arrow" :data-kind="kind" stroke="none">
    <path v-if="shape.shaft" :d="shape.shaft" fill="none" :stroke="color"
          :stroke-width="weight" :stroke-dasharray="dash" stroke-linecap="butt"/>
    <path :d="shape.tip" :transform="shape.transform" :fill="kind === 'outline' ? 'var(--paper)' : color"
          :stroke="kind === 'outline' ? color : 'none'" :stroke-width="weight" stroke-linejoin="round"/>
  </g>
</template>
