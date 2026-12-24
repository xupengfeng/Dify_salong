<script setup>
import { computed } from 'vue'

const props = defineProps({
  x: { type: Number, required: true },
  top: { type: Number, required: true },
  bottom: { type: Number, required: true },
  side: { type: String, default: 'left' },
})

// Both tips stay on the row edges. Only the stems lengthen as the range grows.
const contour = computed(() => {
  const h = props.bottom - props.top
  const mid = h / 2
  return `M0 0
    C5.2 .3 6.6 3.1 6.6 8.5
    C6.5 12 6.2 ${mid - 11} 6.8 ${mid - 7}
    Q7.3 ${mid - 1.9} 12 ${mid}
    Q7.2 ${mid + 1.7} 6.7 ${mid + 7}
    C6.1 ${mid + 11} 6.8 ${h - 12} 6.6 ${h - 8.5}
    C6.5 ${h - 3} 5 ${h - .2} 0 ${h}`
})
</script>

<template>
  <path :transform="`translate(${x} ${top}) scale(${side === 'left' ? -1 : 1} 1)`"
        :d="contour" fill="none" stroke="var(--blue)" stroke-width="3"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"/>
</template>
