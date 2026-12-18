<script setup>
import { computed } from 'vue'
import { labImages } from '../data/labImages'

const props = defineProps({
  file: { type: String, required: true },
  alt: { type: String, required: true },
  crop: { type: Array, default: null },
  width: { type: Number, required: true },
})
const size = computed(() => labImages[props.file])
const box = computed(() => props.crop ?? [0, 0, ...size.value])
</script>

<template>
  <svg class="evidence" :width="width" :height="width * box[3] / box[2]"
       :viewBox="box.join(' ')" overflow="hidden" role="img" :aria-label="alt">
    <title>{{ alt }}</title>
    <image :href="file === 'models.jpg' ? '/evidence/models.jpg' : '/practicum/' + file" :width="size[0]" :height="size[1]"/>
  </svg>
</template>
