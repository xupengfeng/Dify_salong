<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const encoders = [
  { name: 'cl100k_base', groups: ['无', '人', '预', '约'] },
  { name: 'o200k_base', groups: ['无人', '预约'] },
]
// Widths are illustrative, not inference results. Only the chosen continuation is appended.
const rounds = [
  [['未', 246], ['周', 184], ['待', 97]],
  [['明确', 285], ['定', 143], ['知', 75]],
]
const candidates = computed(() => rounds[step.value === 2 ? 0 : 1])
</script>

<template>
  <p v-if="step < 2" class="scope">公开编码器对照</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="编码与生成的两种读法">
    <title>同一短语的切分与下一个 Token 的选择</title>
    <desc v-if="step === 0">只看无人预约这四个汉字，猜一猜会有多少个 Token。</desc>
    <desc v-else-if="step === 1">同一短语在两种公开编码中分别占四个和两个 Token。</desc>
    <desc v-else>每次选出一个单元接回已有序列，然后基于更新的序列再次预测。</desc>

    <g v-if="step < 2">
      <text x="64" y="187" style="font-size: 27px">分词器把文本切成 Token，每个 Token 对应词表中的一个编号。</text>
      <g v-if="step === 0" text-anchor="middle">
        <text x="640" y="366" style="font-size: 64px" class="heavy">无人预约</text>
        <text x="640" y="473" style="font-size: 32px">四个汉字，会用几个 Token？</text>
      </g>
      <g v-else>
        <g v-for="(row, i) in encoders" :key="row.name" :transform="`translate(0 ${300 + i * 165})`">
          <text x="108" y="9" class="codec">{{ row.name }}</text>
          <text v-for="(c,j) in '无人预约'" :key="c" :x="470 + 124*j" y="15"
                text-anchor="middle" style="font-size: 46px" class="heavy">{{ c }}</text>
          <path v-for="(_,j) in row.groups" :key="j"
                :d="`M${414+j*496/row.groups.length} 35v11h${496/row.groups.length-12}v-11`"
                class="emphasis"/>
          <text x="1006" y="12" style="font-size: 33px" class="heavy">{{ row.groups.length }} 个</text>
        </g>
        <text x="640" y="599" text-anchor="middle" style="font-size: 29px" class="heavy">字数相同，编码器选取的切分边界可以不同。</text>
      </g>
      <text x="64" y="674" class="source">tiktoken 0.12.0 · 仅计算短语本身。</text>
    </g>

    <g v-else>
      <text x="64" y="186" style="font-size: 27px">自回归生成把刚选出的 Token 接回序列，作为下一次预测的条件。</text>
      <text x="64" y="259" class="hint">已有序列</text>
      <text x="64" y="321" style="font-size: 36px" class="heavy">小周检查投影设备，截止时间</text>
      <text v-if="step >= 3" x="533" y="321" style="font-size: 36px" class="heavy" :class="{ accent: step === 3 }">未</text>
      <text v-if="step >= 4" x="569" y="321" style="font-size: 36px" class="heavy accent">明确</text>
      <path v-if="step < 4" :d="`M${step === 2 ? 538 : 574} 283v45`" class="line"/>
      <path v-else d="M569 333h72" class="emphasis"/>

      <text x="64" y="404" class="hint">{{ step === 4 ? '第二步选择前的候选分布' : step === 2 ? '第一步的候选分布' : '第二步的候选分布' }}　·　仅示部分候选</text>
      <g v-for="([word, width], i) in candidates" :key="word" :transform="`translate(0 ${451 + i*54})`">
        <text x="64" y="7" style="font-size: 25px" :class="{ accent: step >= 4 && i === 0 }">{{ word }}</text>
        <rect x="164" y="-12" :width="width" height="20" :fill="step >= 4 && i === 0 ? 'var(--blue)' : 'var(--line)'"/>
      </g>
      <g v-if="step === 2">
        <text x="623" y="451" style="font-size: 29px" class="heavy">模型为词表中的候选打分。</text>
        <text x="623" y="512" style="font-size: 25px">Softmax 把分数（logits）转换成概率。</text>
        <text x="623" y="564" style="font-size: 25px">生成策略据此选出下一个 Token。</text>
      </g>
      <g v-else-if="step === 3">
        <text x="623" y="451" style="font-size: 29px" class="heavy">选出“未”，输入序列随之改变。</text>
        <text x="623" y="512" style="font-size: 25px">重新计算下一个 Token 的条件概率。</text>
        <text x="623" y="568" style="font-size: 26px">例如，P(“明确” | …截止时间未)</text>
      </g>
      <g v-else>
        <text x="623" y="451" style="font-size: 29px" class="heavy">继续选出“明确”。</text>
        <text x="623" y="507" style="font-size: 25px">“未明确”符合原文中的“时间还没定”。</text>
        <text x="623" y="559" style="font-size: 25px">生成概率不代表事实正确率。</text>
      </g>
      <text x="64" y="674" class="source">按 o200k_base 切分。条长表示相对概率。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .codec { font: 600 26px Consolas, monospace; }
</style>
