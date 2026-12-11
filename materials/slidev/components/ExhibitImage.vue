<script setup>
import { computed } from 'vue'
import { findCapture } from './captureMedia.js'

const props = defineProps({
  stem: { type: String, required: true },
  caption: { type: String, required: true },
  // Crop only the projected view; clicking opens the full local evidence.
  crop: String,
  size: Array,
})
const src = computed(() => findCapture(props.stem))
const bounds = computed(() => props.crop?.split(/\s+/).map(Number))
</script>

<template>
  <a v-if="src" class="exhibit-image" :href="src" target="_blank" rel="noopener" :aria-label="'放大：' + caption">
    <svg v-if="crop && size" :viewBox="crop" role="img" :aria-label="caption">
      <svg :x="bounds[0]" :y="bounds[1]" :width="bounds[2]" :height="bounds[3]" :viewBox="crop" overflow="hidden">
        <image :href="src" :width="size[0]" :height="size[1]" />
      </svg>
    </svg>
    <img v-else :src="src" :alt="caption">
    <span>{{ caption }} <i aria-hidden="true">↗</i></span>
  </a>
</template>
