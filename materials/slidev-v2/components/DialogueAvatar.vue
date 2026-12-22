<script setup>
import { useId } from 'vue'

defineProps({
  speaker: { type: String, required: true, validator: s => ['user', 'assistant'].includes(s) },
  size: { type: Number, default: 42 },
})
const clip = 'speaker-' + useId()
</script>

<template>
  <svg class="dialogue-avatar" :data-speaker="speaker" :width="size" :height="size"
       viewBox="0 0 100 100" role="img" :aria-label="speaker === 'user' ? '用户' : '问答助手'">
    <defs>
      <clipPath :id="clip"><circle cx="50" cy="50.5" r="45.5"/></clipPath>
    </defs>
    <image :href="speaker === 'user' ? '/art/dialogue-reader.png' : '/art/dialogue-assistant.png'"
           width="100" height="100" :clip-path="`url(#${clip})`"/>
  </svg>
</template>

<style scoped>
.dialogue-avatar { display: inline-block; vertical-align: middle; flex: none; pointer-events: none; }
</style>
