<script setup>
import { computed } from 'vue'
import { labImages } from '../data/labImages'
import DialogueAvatar from './DialogueAvatar.vue'
import LabShot from './LabShot.vue'

const props = defineProps({
  file: { type: String, required: true },
  alt: { type: String, required: true },
  crop: Array,
  width: { type: Number, required: true },
  userY: Number,
  assistantY: Number,
})

// Anchors are in the original capture's pixels. Keep the portraits in the left margin
// and skip turns outside the crop, including questions above an expanded execution log.
const box = computed(() => props.crop ?? [0, 0, ...labImages[props.file]])
const scale = computed(() => props.width / box.value[2])
const turns = computed(() => [
  { speaker: 'user', y: props.userY },
  { speaker: 'assistant', y: props.assistantY },
].filter(t => t.y >= box.value[1] && t.y < box.value[1] + box.value[3]))
</script>

<template>
  <svg class="evidence dialogue-shot" :width="width" :height="box[3] * scale" overflow="visible">
    <LabShot :file="file" :alt="alt" :crop="crop" :width="width"/>
    <DialogueAvatar v-for="turn in turns" :key="turn.speaker" :speaker="turn.speaker"
                    x="-42" :y="(turn.y - box[1]) * scale - 18" :size="36"/>
  </svg>
</template>

<style scoped>
.dialogue-shot { overflow: visible; }
</style>
