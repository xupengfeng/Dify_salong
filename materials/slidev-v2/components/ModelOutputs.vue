<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import SketchBubble from './SketchBubble.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
// A few signed coordinates, not the embedding of this question.
const sample = [0.3, -0.2, 0.5]
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="同一业务问题的三类输出形态示意">
    <title>向量、候选顺序和答复</title>
    <desc>输出形态示意（非实测）：给出一句借阅问题，对照一组示意向量分量、两条候选的相关性次序和一段自然语言答复。模型按任务需要选用。</desc>
    <DialogueAvatar speaker="user" x="64" y="168" :size="50"/>
    <text x="126" y="204" style="font-size: 31px" class="heavy">普通图书还没到期，也<tspan :class="{ accent: step >= 2 }">没人预约</tspan>，我在哪里续借？</text>

    <g style="font-size:27px" class="heavy">
      <text x="64" y="290">{{ step ? 'Embedding　向量化' : '一组数值' }}</text>
      <text x="466" y="290">{{ step ? 'Rerank　重排' : '候选条款的次序' }}</text>
      <text x="846" y="290">{{ step ? 'LLM　生成' : '自然语言答复' }}</text>
    </g>
    <path d="M64 312H399 M466 312H781 M846 312H1216" class="fine"/>

    <g transform="translate(65 100)">
      <path d="M0 351H300" class="line"/>
      <g v-for="(value, i) in sample" :key="i" :transform="`translate(${14+i*78} 351)`">
        <rect :y="-Math.max(0, value)*150" width="46" :height="Math.abs(value)*150"
              :fill="value > 0 ? 'var(--muted)' : 'var(--note)'"/>
        <text x="23" :y="value > 0 ? -value*150-12 : -value*150+26"
              text-anchor="middle" style="font-size: 22px">{{ value }}</text>
      </g>
      <text x="251" y="336" style="font-size: 28px">…</text>
      <text x="0" y="452" class="hint">{{ step ? '把文本编码为语义向量' : '向量的部分分量' }}</text>
    </g>

    <g transform="translate(466 100)">
      <circle cx="17" cy="296" r="21" :fill="step >= 2 ? 'var(--blue)' : 'var(--ink)'"/>
      <text x="17" y="305" class="rank" style="fill: white">1</text>
      <text x="50" y="305" style="font-size: 26px" :class="{ accent: step >= 2, heavy: step >= 2 }">无人预约条款</text>
      <path d="M0 339H277" class="fine"/>
      <circle cx="17" cy="382" r="21" fill="var(--tint)"/>
      <text x="17" y="391" class="rank">2</text>
      <text x="50" y="391" style="font-size: 26px">已被预约条款</text>
      <text x="0" y="452" class="hint">{{ step ? '对问题与候选条款联合打分' : '按相关性排列候选条款' }}</text>
    </g>

    <g transform="translate(846 100)">
      <DialogueAvatar speaker="assistant" x="-3" y="281" :size="52"/>
      <SketchBubble transform="translate(66 256)" :width="304" :height="148" :tail-y="51" :tail-length="12"
                    fill="var(--tint)" stroke="#93ADE5"/>
      <text x="84" y="316" style="font-size: 28px">在“我的借阅”中</text>
      <text x="84" y="362" style="font-size: 28px">选择“申请续借”。</text>
      <text x="0" y="452" class="hint">{{ step ? '依据指令和上下文组织答复' : '依据条款组织的答复' }}</text>
    </g>

    <text v-if="step === 0" x="64" y="652" style="font-size:26px" class="heavy">哪些输出供程序计算，哪些可以直接展示给读者？</text>
    <text v-else-if="step === 1" x="64" y="652" style="font-size:25px">重排模型给出相关性分数，检索系统据此调整候选次序。</text>
    <g v-else>
      <text x="466" y="615" style="font-size:22px" class="heavy">排在第一的条款适用吗？</text>
      <text x="846" y="615" style="font-size:22px" class="accent heavy">核对书种、到期和预约状态</text>
      <text x="846" y="654" style="font-size:22px">普通图书，未到期，没人预约。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .rank { font: 650 26px var(--digits); text-anchor: middle; fill: var(--muted); }
</style>
