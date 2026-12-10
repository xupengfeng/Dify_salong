<script setup>
import { computed } from 'vue'

const props = defineProps({ reference: Object, image: String })
const regions = computed(() => {
  const [width, height] = props.reference.size
  return props.reference.regions.map(region => {
    const [x, y, w, h] = region.rect
    const pad = Math.min(w * .07, h * .2)
    const left = Math.max(0, x - pad)
    const top = Math.max(0, y - pad)
    const cropWidth = Math.min(width, x + w + pad) - left
    const cropHeight = Math.min(height, y + h + pad) - top
    return {
      ...region, x, y, w, h, left, top, cropWidth, cropHeight,
      box: { left: x / width * 100 + '%', top: y / height * 100 + '%',
        width: w / width * 100 + '%', height: h / height * 100 + '%' },
      pinAbove: (y + h / 2) / height > .5,
    }
  })
})
</script>

<template>
  <section class="field-walk">
    <div class="field-location">
      <h3>{{ reference.location }}</h3>
      <a class="overview-image" :style="{ maxWidth: (reference.size[0] / reference.size[1] * 218) + 'px' }"
         :href="image" target="_blank" rel="noopener" :aria-label="'打开完整截图：' + reference.label">
        <img :src="image" :alt="reference.label">
        <span v-for="(r, i) in regions" :key="r.title" :style="r.box" class="region-box">
          <b :class="{ above: r.pinAbove }">{{ i + 1 }}</b>
        </span>
      </a>
    </div>
    <div class="field-details">
      <div v-for="(r, i) in regions" :key="r.title" class="field-row">
        <div class="field-crop">
          <svg :viewBox="'0 0 ' + r.cropWidth + ' ' + r.cropHeight" role="img" :aria-label="r.title">
            <svg :width="r.cropWidth" :height="r.cropHeight" overflow="hidden">
              <image :href="image" :x="-r.left" :y="-r.top" :width="reference.size[0]" :height="reference.size[1]" />
              <rect :x="r.x-r.left" :y="r.y-r.top" :width="r.w" :height="r.h" rx="2"
                    fill="none" stroke="var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke" />
            </svg>
          </svg>
        </div>
        <div><h3><b>{{ i + 1 }}</b>{{ r.title }}</h3><p>{{ r.description }}</p></div>
      </div>
    </div>
  </section>
</template>
