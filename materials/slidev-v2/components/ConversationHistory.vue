<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const conditions = [
  { x: 466, name: '图书类型', single: '未知', follow: '普通图书', action: '沿用' },
  { x: 704, name: '到期状态', single: '未知', follow: '未到期', action: '沿用' },
  { x: 943, name: '预约状态', single: '已被预约', follow: '已被预约', action: '更新' },
]
const mechanisms = [
  ['本轮输入', '携带最新提问与业务更正，', '优先覆盖冲突的历史条件。', 64],
  ['节点记忆（Memory）', '按节点开关带入历史消息，', '独立于自定义条数上限开关。', 456],
  ['显式会话变量', '由应用写入并跨轮读取；', '本课未定义，仅依消息历史。', 848],
]
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="多轮追问条件变化与三种会话机制">
    <title>追问时能保留哪些条件及三种会话机制</title>
    <desc v-if="step === 0">新会话里只收到“那被预约了呢？”</desc>
    <desc v-else-if="step < 3">先看只收到追问时能确定什么，再根据首轮原话判断。</desc>
    <desc v-else>区分本轮输入、节点记忆与显式会话变量三种机制，并用本轮条件更新预约状态。</desc>

    <g v-if="step >= 2">
      <path d="M83 200V276" class="line"/>
      <circle cx="83" cy="200" r="8" fill="var(--paper)" stroke="var(--line)" stroke-width="3"/>
      <text x="114" y="208" class="hint">首轮</text>
      <text x="271" y="208" style="font-size: 27px">普通图书还没到期，也<tspan :class="{ heavy: step >= 3 }">没人预约</tspan>，我在哪里续借？</text>
    </g>
    <circle cx="83" cy="276" r="8" fill="var(--ink)"/>
    <text x="114" y="284" class="hint">本轮</text>
    <text x="271" y="288" style="font-size: 36px" class="heavy">那<tspan :class="{ accent: step >= 3 }">被预约</tspan>了呢？</text>

    <g v-if="step === 0">
      <text x="271" y="420" style="font-size: 27px">Chatflow 在每轮新消息触发时重新执行编排流程。</text>
      <text x="271" y="480" style="font-size: 27px">省略的业务条件须依历史消息恢复，或向用户追问确认。</text>
    </g>
    <g v-else>
      <path d="M64 388H1216 M64 456H1216" class="fine"/>
      <text x="64" y="368" class="hint">会话与轮次</text>
      <text x="64" y="432" style="font-size: 25px">新会话，只有本轮</text>
      <text v-if="step >= 2" x="64" y="502" style="font-size: 25px">{{ step === 2 ? '同一会话，首轮条件' : '同一会话，本轮条件' }}</text>
      <g v-for="c in conditions" :key="c.name" :transform="`translate(${c.x} 0)`">
        <text x="0" y="368" class="hint">{{ c.name }}</text>
        <text x="0" y="432" style="font-size: 25px">{{ c.single }}</text>
        <text v-if="step === 2" x="0" y="502" style="font-size: 25px">{{ c.action === '更新' ? '无人预约' : c.follow }}</text>
        <g v-if="step >= 3" :class="{ 'history-changed': c.action === '更新' }">
          <text x="0" y="502" style="font-size: 25px" class="heavy">{{ c.follow }}</text>
          <text x="124" y="501" class="hint">{{ c.action }}</text>
        </g>
      </g>

      <text v-if="step === 1" x="64" y="618" style="font-size: 27px" class="heavy">书种与到期状态缺失，须向用户追问确认，避免自行补齐。</text>
      <text v-else-if="step === 2" x="64" y="618" style="font-size: 27px" class="heavy">首轮提供书种与到期状态，本轮追问覆盖更新预约条件。</text>

      <g v-else>
        <path d="M64 544H1216" class="line"/>
        <g v-for="([title, line1, line2, x]) in mechanisms" :key="title" :transform="`translate(${x} 584)`">
          <text class="heavy" style="font-size: 22px">{{ title }}</text>
          <text y="34" class="hint" style="font-size: 19px">{{ line1 }}</text>
          <text y="62" class="hint" style="font-size: 19px">{{ line2 }}</text>
        </g>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .history-changed text { fill: var(--blue); }
</style>
