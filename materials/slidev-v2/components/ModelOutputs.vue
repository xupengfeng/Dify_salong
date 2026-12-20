<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
// A few signed coordinates, not the embedding of this question.
const sample = [0.3, -0.2, 0.5]
</script>

<template>
  <p class="scope">输出形态示意 · 非实测</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="同一业务问题的三类输出形态示意">
    <title>向量、候选顺序和答复</title>
    <desc>输出形态示意（非实测）：给出一句借阅问题，对照一组示意向量分量、两条候选的相关性次序和一段自然语言答复。模型按任务需要选用。</desc>
    <text x="64" y="204" style="font-size: 31px" class="heavy">普通图书还没到期，也<tspan :class="{ accent: step >= 2 }">没人预约</tspan>，我在哪里续借？</text>

    <g transform="translate(65 0)">
      <path d="M0 351H300" class="line"/>
      <g v-for="(value, i) in sample" :key="i" :transform="`translate(${14+i*78} 351)`">
        <rect :y="-Math.max(0, value)*150" width="46" :height="Math.abs(value)*150"
              :fill="value > 0 ? 'var(--muted)' : 'var(--note)'"/>
        <text x="23" :y="value > 0 ? -value*150-12 : -value*150+26"
              text-anchor="middle" style="font-size: 22px">{{ value }}</text>
      </g>
      <text x="251" y="336" style="font-size: 28px">…</text>
      <text x="0" y="452" class="hint">向量的部分分量</text>
    </g>

    <g transform="translate(466 0)">
      <text x="0" y="306" class="rank">1</text>
      <text x="50" y="305" style="font-size: 26px" :class="{ accent: step >= 2, heavy: step >= 2 }">无人预约条款</text>
      <path d="M0 339H277" class="fine"/>
      <text x="0" y="392" class="rank">2</text>
      <text x="50" y="391" style="font-size: 26px">已被预约条款</text>
      <text x="0" y="452" class="hint">两条候选的相关性次序</text>
    </g>

    <g transform="translate(846 0)">
      <path d="M0 273V401" class="line"/>
      <text x="28" y="319" style="font-size: 30px">在“我的借阅”中</text>
      <text x="28" y="376" style="font-size: 30px">选择“申请续借”。</text>
      <text x="0" y="452" class="hint">依据条款组织的答复</text>
    </g>

    <path d="M64 480H1216" class="fine"/>
    <text v-if="step === 0" x="64" y="559" style="font-size: 29px" class="heavy">向量用于检索，相关性分数用于排序，生成的文本用于答复。</text>
    <g v-else>
      <g style="font-size: 27px" font-weight="700">
        <text x="64" y="535">Embedding　向量化</text>
        <text x="466" y="535">Rerank　重排</text>
        <text x="846" y="535">LLM　生成</text>
      </g>
      <g style="font-size: 24px">
        <text x="64" y="579">将文本编码为语义向量</text>
        <text x="466" y="579">对问题与候选联合打分</text>
        <text x="846" y="579">依指令与上下文生成答复</text>
      </g>
      <text v-if="step === 1" x="64" y="666" style="font-size: 26px">重排模型输出相关性分数，检索系统据此调整候选次序。</text>
      <text v-else x="64" y="666" style="font-size: 26px" class="heavy">重排衡量相关性；最终选用条款须逐项核对书种、到期与预约条件。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .rank { font: 600 34px var(--digits); fill: var(--muted); }
</style>
