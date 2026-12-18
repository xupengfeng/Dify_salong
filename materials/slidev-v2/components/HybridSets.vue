<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const mask = 'vector-hits-' + useId()
const vector = ['甲', '乙']
const fullText = ['乙', '丙']
const union = [...new Set([...vector, ...fullText])]
const common = union.filter(id => vector.includes(id) && fullText.includes(id))

// Offsets from the centre of the pair. Both lobes of the union use the original radius.
const radius = 164
const offset = 98
const h = Math.sqrt(radius ** 2 - offset ** 2)
const outline = `M0 ${-h} A${radius} ${radius} 0 1 0 0 ${h} A${radius} ${radius} 0 1 0 0 ${-h}Z`
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="同一问题经两路检索得到的候选集合">
    <title>向量检索与全文检索</title>
    <desc>两路按片段身份比较。一个片段可能同时出现在两个集合里。</desc>
    <text x="64" y="184" class="heavy" style="font-size: 27px">{{ question }}</text>

    <g style="font-size: 24px">
      <text x="64" y="280" class="heavy" style="font-size: 29px">向量检索</text>
      <text x="64" y="330">比较问题和片段的向量相似度。</text>
      <text x="64" y="370">“排队等书”也可能匹配“已预约”。</text>
      <text x="64" y="459" class="heavy" style="font-size: 29px">全文检索</text>
      <text x="64" y="509">按分词词项匹配“普通图书”“预约”等词。</text>
      <text x="64" y="549">逾期条款同样包含“普通图书”。</text>
    </g>

    <g transform="translate(856 415)" text-anchor="middle">
      <text v-if="step === 2" y="-182" class="heavy accent" style="font-size: 25px">混合检索 · 去重后的候选</text>
      <g v-else style="font-size: 24px">
        <text x="-180" y="-182">向量检索</text>
        <text x="180" y="-182">全文检索</text>
      </g>
      <g v-if="step === 0">
        <g v-for="(route, i) in [vector, fullText]" :key="i" :transform="`translate(${i ? 180 : -180} 0)`">
          <circle :r="radius" class="line"/>
          <g v-for="(id, j) in route" :key="id" :transform="`translate(${j ? 72 : -72} 0)`">
            <text class="heavy" style="font-size: 38px">{{ id }}</text>
            <text y="47" style="font-size: 23px">{{ rules[id].brief }}</text>
          </g>
        </g>
      </g>
      <g v-else>
        <g v-if="step === 1">
          <defs><clipPath :id="mask"><circle :cx="-offset" :r="radius"/></clipPath></defs>
          <circle :cx="offset" :r="radius" :clip-path="`url(#${mask})`" fill="var(--tint)"/>
          <circle v-for="x in [-offset, offset]" :key="x" :cx="x" :r="radius" class="line"/>
        </g>
        <path v-else :d="outline" fill="var(--tint)" stroke="var(--blue)" stroke-width="3.5"/>
        <g v-for="(id, i) in union" :key="id" :transform="`translate(${(i - 1) * 166} 0)`">
          <text class="heavy" :class="{ accent: step === 1 && common.includes(id) }" style="font-size: 38px">{{ id }}</text>
          <text y="47" style="font-size: 23px">{{ rules[id].brief }}</text>
        </g>
      </g>
    </g>
    <g class="heavy" style="font-size: 27px">
      <text v-if="step === 0" x="64" y="660">假设两路分别返回图示候选（共 {{ vector.length + fullText.length }} 项），重复片段按片段标识归并。</text>
      <text v-else-if="step === 1" x="64" y="660">两路命中的乙均源自表一第 {{ rules.乙.row }} 行，合并去重后仅保留一份。</text>
      <text v-else x="64" y="660">去重后保留 {{ union.length }} 个独立片段；两路同中仍须经排序与业务条件核验。</text>
    </g>
  </svg>
</template>
