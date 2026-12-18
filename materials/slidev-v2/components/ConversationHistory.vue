<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const conditions = [
  { x: 466, name: '图书类型', single: '未知', follow: '普通图书', action: '沿用' },
  { x: 704, name: '到期状态', single: '未知', follow: '未到期', action: '沿用' },
  { x: 943, name: '预约状态', single: '已被预约', follow: '已被预约', action: '更新' },
]
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="同一句追问在两种会话中的条件">
    <title>追问时能保留哪些条件</title>
    <desc v-if="step === 0">新会话里只收到“那被预约了呢？”</desc>
    <desc v-else-if="step < 3">先看只收到追问时能确定什么，再根据首轮原话判断。</desc>
    <desc v-else>能读取首轮时，保留普通图书和未到期两项，把没人预约改为已被预约。</desc>

    <g v-if="step >= 2">
      <path d="M83 214V296" class="line"/>
      <circle cx="83" cy="214" r="8" fill="var(--paper)" stroke="var(--line)" stroke-width="3"/>
      <text x="114" y="222" class="hint">首轮</text>
      <text x="271" y="222" style="font-size: 28px">普通图书还没到期，也<tspan :class="{ heavy: step >= 3 }">没人预约</tspan>，我在哪里续借？</text>
    </g>
    <circle cx="83" cy="296" r="8" fill="var(--ink)"/>
    <text x="114" y="304" class="hint">本轮</text>
    <text x="271" y="309" style="font-size: 38px" class="heavy">那<tspan :class="{ accent: step >= 3 }">被预约</tspan>了呢？</text>

    <g v-if="step === 0">
      <text x="271" y="438" style="font-size: 29px">Chatflow 每收到一条新消息，就执行一轮流程。</text>
      <text x="271" y="499" style="font-size: 29px">省略的业务条件需要从历史消息中恢复，或向用户确认。</text>
    </g>
    <g v-else>
      <path d="M64 425H1216 M64 506H1216" class="fine"/>
      <text x="64" y="404" class="hint">会话与轮次</text>
      <text x="64" y="476" style="font-size: 26px">新会话，只有本轮</text>
      <text v-if="step >= 2" x="64" y="560" style="font-size: 26px">{{ step === 2 ? '同一会话，首轮条件' : '同一会话，本轮条件' }}</text>
      <g v-for="c in conditions" :key="c.name" :transform="`translate(${c.x} 0)`">
        <text x="0" y="404" class="hint">{{ c.name }}</text>
        <text x="0" y="476" style="font-size: 26px">{{ c.single }}</text>
        <text v-if="step === 2" x="0" y="560" style="font-size: 26px">{{ c.action === '更新' ? '无人预约' : c.follow }}</text>
        <g v-if="step >= 3" :class="{ changed: c.action === '更新' }">
          <text x="0" y="560" style="font-size: 26px" class="heavy">{{ c.follow }}</text>
          <text x="127" y="559" class="hint">{{ c.action }}</text>
        </g>
      </g>
      <text v-if="step === 1" x="64" y="637" style="font-size: 27px" class="heavy">书种和到期状态还要向读者确认。</text>
      <text v-else-if="step === 2" x="64" y="637" style="font-size: 27px" class="heavy">首轮提供了书种和到期状态。本轮追问改变了预约条件。</text>
      <text v-else x="64" y="637" style="font-size: 27px" class="heavy">节点记忆按配置带入历史消息，用本轮明确的新条件更新旧条件。</text>
      <text v-if="step >= 3" x="64" y="681" class="source">会话变量由应用显式写入并跨轮读取。表中三项是条件归纳。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .changed text { fill: var(--blue); }
</style>
