<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">上下文窗口示意 · 面积不表示 Token 数</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="应用可用资源和实际输入的范围">
    <title>本轮上下文与回答余量</title>
    <desc v-if="step < 2">假设两份纪要都可用，本轮用户消息只包含第一份，另有系统指令。</desc>
    <desc v-else>借阅助手在系统消息中引用检索结果，实际输入还包含带入的历史和用户本轮问题。</desc>

    <text v-if="step < 2" x="64" y="186" style="font-size: 28px">另一份纪要补充了日期，这次能填“周五前”吗？</text>
    <text v-else x="64" y="186" style="font-size: 28px">借阅助手在系统消息中引用检索片段，作为回答问题的依据。</text>

    <text x="64" y="252" class="hint heavy">{{ step < 2 ? '两份可用纪要 · 假设情境' : '借阅助手可用的资料' }}</text>
    <text x="526" y="252" class="hint heavy">上下文窗口（Context Window）</text>
    <path class="fine" d="M64 270H439"/>
    <rect x="526" y="270" width="688" height="310" fill="none" stroke="var(--line)" stroke-width="2"/>
    <path d="M528 510H1212V579H528Z" fill="var(--tint)"/>
    <path d="M527 510H1213" class="line" stroke-dasharray="6 6"/>
    <text x="870" y="554" text-anchor="middle" class="hint">为生成回答留出余量</text>

    <g v-if="step < 2">
      <text x="64" y="323" style="font-size: 26px" class="heavy">会议记录 A</text>
      <text x="64" y="369" style="font-size: 25px">小周检查设备，时间还没定。</text>
      <text x="64" y="463" style="font-size: 26px" class="heavy">补充记录 B</text>
      <text x="64" y="509" style="font-size: 25px">小周确认周五前完成。</text>

      <text x="560" y="318" class="hint">系统消息 · 任务要求</text>
      <text x="560" y="361" style="font-size: 26px">提取已定事项，缺失的期限写“未明确”。</text>
      <text x="560" y="427" class="hint">用户消息 · 会议记录 A</text>
      <text x="560" y="470" style="font-size: 26px" :class="{ accent: step, heavy: step }">小周检查设备，时间还没定。</text>
      <g v-if="step === 1">
        <path class="emphasis" d="M420 349H469Q477 349 477 357V442Q477 450 485 450H527"/>
        <path d="M513 443L527 450L513 457Z" fill="var(--blue)"/>
        <text x="64" y="553" class="hint">本轮未送入</text>
        <text x="64" y="661" class="heavy" style="font-size: 27px">本轮提示（Prompt）包含系统消息和用户消息。期限仍写“未明确”。</text>
      </g>
      <text v-else x="64" y="661" class="hint">本例的提示（Prompt）由系统消息与用户消息组成。请从中找依据。</text>
    </g>

    <g v-else>
      <text x="64" y="327" class="heavy" style="font-size: 26px">借阅指南的检索结果</text>
      <text x="64" y="369" class="hint">绑定到节点的“上下文”字段</text>
      <text x="64" y="453" class="heavy" style="font-size: 26px">会话中的历史消息</text>
      <text x="64" y="495" class="hint">按节点配置取用</text>
      <path d="M405 356H527" class="emphasis"/>
      <path d="M513 349L527 356L513 363Z" fill="var(--blue)"/>
      <path d="M398 439H455Q463 439 463 431V423Q463 415 471 415H527" class="line"/>
      <path d="M513 408L527 415L513 422Z" fill="var(--line)"/>

      <g class="hint">
        <text x="557" y="341">系统消息</text>
        <path d="M706 287H690V378H706" class="line"/>
        <text x="557" y="423">历史消息</text><text x="557" y="479">用户消息</text>
      </g>
      <g style="font-size: 24px">
        <text x="728" y="310">只依照指南中适用的条款回答。</text>
        <text x="728" y="363" class="accent heavy">在“我的借阅”中选择“申请续借”。</text>
        <text x="728" y="423">普通图书，未到期且无人预约。</text>
        <text x="728" y="479">我在哪里续借？</text>
      </g>
      <text x="64" y="661" style="font-size: 27px" class="heavy">本例在提示中引用 Context 字段提供的内容，没有新增消息角色。</text>
    </g>
  </svg>
</template>
