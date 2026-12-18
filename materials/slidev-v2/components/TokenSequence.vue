<script setup>
import { computed, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const arrowId = 'p08-flow-' + useId()
const encoders = [
  { name: 'cl100k_base', groups: ['无', '人', '预', '约'] },
  { name: 'o200k_base', groups: ['无人', '预约'] },
]
// Widths are illustrative only, not actual inference scores or billing metrics.
const rounds = [
  [['未', 228], ['周', 170], ['待', 90]],
  [['明确', 260], ['定', 132], ['知', 70]],
]
const candidates = computed(() => rounds[step.value === 2 ? 0 : 1])
const stages = [
  { label: '已有序列', x: 138, active: s => s === 4 },
  { label: '词表打分', x: 389, active: s => s === 2 },
  { label: '概率分布', x: 640, active: s => s === 2 },
  { label: '解码选择', x: 891, active: s => s === 3 },
  { label: '接回前缀', x: 1142, active: s => s === 3 },
]
</script>

<template>
  <p v-if="step < 2" class="scope">公开编码器对照</p>
  <p v-else class="scope">自回归生成机制 · 教学示意</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="Token 编码与自回归概率生成机制">
    <title>同一短语的切分与自回归概率生成</title>
    <desc v-if="step === 0">只看无人预约这四个汉字，猜一猜会有多少个 Token。</desc>
    <desc v-else-if="step === 1">同一短语在两种公开编码中分别占四个和两个 Token。</desc>
    <desc v-else>已有序列经词表打分、带温度 Softmax 概率分布与解码选择，将选出的 Token 接回前缀继续预测。</desc>
    <defs>
      <marker :id="arrowId" markerWidth="12" markerHeight="12" refX="11" refY="6" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L12 6L0 12Z" fill="var(--line)"/>
      </marker>
    </defs>

    <g v-if="step < 2">
      <text x="64" y="187" style="font-size: 27px">分词器将文本切分为 Token 单元，各单元映射至词表中的唯一编号。</text>
      <g v-if="step === 0" text-anchor="middle">
        <text x="640" y="366" style="font-size: 64px" class="heavy">无人预约</text>
        <text x="640" y="473" style="font-size: 30px">待切分短语（4 个汉字 · 对应若干子词/字节单元）</text>
      </g>
      <g v-else>
        <g v-for="(row, i) in encoders" :key="row.name" :transform="`translate(0 ${300 + i * 165})`">
          <text x="108" y="9" class="tok-codec">{{ row.name }}</text>
          <text v-for="(c, j) in '无人预约'" :key="c" :x="470 + 124 * j" y="15"
                text-anchor="middle" style="font-size: 46px" class="heavy">{{ c }}</text>
          <path v-for="(_, j) in row.groups" :key="j"
                :d="`M${414 + j * 496 / row.groups.length} 35v11h${496 / row.groups.length - 12}v-11`"
                class="emphasis"/>
          <text x="1006" y="12" style="font-size: 33px" class="heavy">{{ row.groups.length }} 个</text>
        </g>
        <text x="640" y="599" text-anchor="middle" style="font-size: 27px" class="heavy">字符数相同，不同编码器的切分粒度与 Token 数量仍存在差异。</text>
      </g>
      <text x="64" y="676" class="source">tiktoken 0.12.0 公开编码对照 · 仅统计短语本身，不代表课堂模型实际分词与计费。</text>
    </g>

    <g v-else>
      <!-- Five-stage mechanism flow -->
      <g v-for="(st, i) in stages" :key="st.label">
        <path v-if="i" :d="`M${stages[i - 1].x + 74} 192H${st.x - 76}`" class="line" :marker-end="`url(#${arrowId})`"/>
        <rect :x="st.x - 74" y="168" width="148" height="48" rx="5"
              :fill="st.active(step) ? 'var(--tint)' : 'var(--paper)'"
              :stroke="st.active(step) ? 'var(--blue)' : 'var(--line)'" stroke-width="2"/>
        <text :x="st.x" y="200" text-anchor="middle" style="font-size: 22px"
              :class="st.active(step) ? 'accent heavy' : 'heavy'">{{ st.label }}</text>
      </g>

      <text x="64" y="264" class="hint">已有序列（前缀 x<tspan style="font-size: 16px" dy="4">&lt;t</tspan><tspan dy="-4">）</tspan></text>
      <text x="64" y="318" style="font-size: 35px" class="heavy">小周检查投影设备，截止时间</text>
      <text v-if="step >= 3" x="519" y="318" style="font-size: 35px" class="heavy" :class="{ accent: step === 3 }">未</text>
      <text v-if="step >= 4" x="554" y="318" style="font-size: 35px" class="heavy accent">明确</text>
      <path v-if="step < 4" :d="`M${step === 2 ? 524 : 559} 281v44`" class="line"/>
      <path v-else d="M554 330h70" class="emphasis"/>

      <path d="M64 358H1216" class="fine"/>

      <text x="64" y="398" class="hint">{{ step === 4 ? '第二步选择前的候选分布' : step === 2 ? '第一步的候选分布' : '第二步的候选分布' }}　·　仅示部分候选</text>
      <g v-for="([word, width], i) in candidates" :key="word" :transform="`translate(0 ${446 + i * 54})`">
        <text x="64" y="7" style="font-size: 25px" :class="{ accent: step >= 4 && i === 0 }">{{ word }}</text>
        <rect x="164" y="-12" :width="width" height="20" :fill="step >= 4 && i === 0 ? 'var(--blue)' : 'var(--line)'"/>
      </g>
      <text x="64" y="608" class="source">条长为教学示意，非 DeepSeek 实测概率。</text>

      <path d="M548 380V616" class="fine"/>

      <g v-if="step === 2">
        <text x="582" y="402" style="font-size: 26px" class="heavy">词表打分（logits z）经 Softmax 转为分布</text>
        <g class="tok-math">
          <text x="582" y="486" style="font-size: 31px">p<tspan style="font-size: 21px" dy="6">i</tspan><tspan dy="-6"> =</tspan></text>
          <text x="782" y="460" text-anchor="middle" style="font-size: 29px">exp(z<tspan style="font-size: 20px" dy="5">i</tspan><tspan dy="-5"> / τ)</tspan></text>
          <path d="M656 475H908" stroke="var(--ink)" stroke-width="2.2"/>
          <text x="782" y="511" text-anchor="middle" style="font-size: 29px">Σ<tspan style="font-size: 20px" dy="5">j</tspan><tspan dy="-5"> exp(z</tspan><tspan style="font-size: 20px" dy="5">j</tspan><tspan dy="-5"> / τ)</tspan></text>
          <text x="926" y="486" style="font-size: 28px">,　τ &gt; 0</text>
        </g>
        <text x="582" y="564" style="font-size: 22px">z 为给定前缀的原始打分；温度 τ 与采样、截断</text>
        <text x="582" y="598" style="font-size: 22px">等解码策略共同决定实际选出的下一个 Token。</text>
      </g>

      <g v-else-if="step === 3">
        <text x="582" y="402" style="font-size: 26px" class="heavy">选出“未”接回前缀，联合概率按链式分解</text>
        <g class="tok-math">
          <text x="582" y="484" style="font-size: 31px">P(x<tspan style="font-size: 20px" dy="6">1:T</tspan><tspan dy="-6">) =</tspan></text>
          <text x="748" y="446" text-anchor="middle" style="font-size: 19px">T</text>
          <text x="748" y="489" text-anchor="middle" style="font-size: 40px">∏</text>
          <text x="748" y="514" text-anchor="middle" style="font-size: 19px">t=1</text>
          <text x="782" y="484" style="font-size: 31px">P(x<tspan style="font-size: 20px" dy="6">t</tspan><tspan dy="-6"> | x</tspan><tspan style="font-size: 20px" dy="6">&lt;t</tspan><tspan dy="-6">)</tspan></text>
        </g>
        <text x="582" y="564" style="font-size: 23px" class="accent heavy">下一步重新计算 P(“明确” | …截止时间未)</text>
        <text x="582" y="600" style="font-size: 22px">前缀更新后，所有候选的条件概率分布随之变化。</text>
      </g>

      <g v-else>
        <text x="582" y="416" style="font-size: 28px" class="heavy">继而选出“明确”</text>
        <text x="582" y="472" style="font-size: 24px">“未明确”与原文“时间还没定”保持一致。</text>
        <text x="582" y="524" style="font-size: 25px" class="accent heavy">语言生成概率与事实正确率分属不同维度。</text>
        <text x="582" y="576" style="font-size: 21px" class="hint">续写“周五前”在语言上同样连贯，但归属小林，须依原文核验。</text>
      </g>

      <text x="64" y="676" class="source">示例续写按 o200k_base 切分；示意分布独立于课堂 DeepSeek 实测概率与计费。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .tok-codec { font: 600 26px Consolas, monospace; }
.lecture .lesson-figure .tok-math text { font-family: "Cambria Math", "STIX Two Math", Georgia, serif; fill: var(--ink); }
</style>
