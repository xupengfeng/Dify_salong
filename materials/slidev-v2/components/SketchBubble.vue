<script setup>
import { computed } from 'vue'

const props = defineProps({
  width: { type: Number, required: true },
  height: { type: Number, required: true },
  tailY: Number,
  tailLength: { type: Number, default: 9 },
})

// Keep the pen bow independent of message length and anchor the tip to the avatar.
const outline = computed(() => {
  const { width: w, height: h, tailLength } = props
  const tip = props.tailY ?? h / 2
  return `M17 0
    C${w * 0.32} -2.6 ${w * 0.71} 1.7 ${w - 19} -0.2
    Q${w + 0.6} -0.6 ${w} 17
    Q${w - 0.9} ${h * 0.55} ${w + 0.2} ${h - 16}
    Q${w + 0.8} ${h + 0.4} ${w - 16} ${h}
    C${w * 0.64} ${h + 2.4} ${w * 0.34} ${h - 1.6} 18 ${h + 0.3}
    Q-0.6 ${h + 0.5} 0 ${h - 15}
    L0 ${tip + tailLength}
    Q0 ${tip + 3} ${-tailLength} ${tip}
    Q0 ${tip - 2} 0 ${tip - tailLength}
    L0 16 Q0.4 0.4 17 0Z`
})
</script>

<template>
  <path :d="outline" stroke-width="2" stroke-linejoin="round" aria-hidden="true"/>
</template>
