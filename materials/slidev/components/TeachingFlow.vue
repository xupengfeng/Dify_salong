<script setup>
import { computed } from 'vue'
import { sketchDiagram } from './sketchDiagrams.js'

const props = defineProps({ kind: { type: String, required: true } })
const scene = computed(() => sketchDiagram(props.kind))
</script>

<template>
  <svg class="sketch-diagram" :class="'sketch-' + kind"
       :viewBox="'0 0 900 ' + scene.height" role="img" :aria-label="scene.description">
    <title>{{ scene.description }}</title>
    <g stroke-linecap="round" stroke-linejoin="round">
      <path v-for="(p, i) in scene.paths" :key="i"
            :d="p.d" :stroke="p.stroke" :stroke-width="p.strokeWidth" :fill="p.fill" />
    </g>
    <text v-for="(label, i) in scene.labels" :key="i" :x="label.x" :y="label.y"
          :text-anchor="label.anchor" :fill="label.color" :font-size="label.size" :font-weight="label.weight">
      {{ label.value }}
    </text>
  </svg>
</template>
