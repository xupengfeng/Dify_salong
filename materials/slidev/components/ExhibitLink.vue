<script setup>
import { findCapture } from './captureMedia.js'
defineProps({ stem: String, label: String })
</script>

<template><a :href="findCapture(stem)" target="_blank" rel="noopener">{{ label }} ↗</a></template>
