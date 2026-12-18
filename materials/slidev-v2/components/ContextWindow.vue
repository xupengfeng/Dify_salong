<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const concepts = [
  {
    name: 'Context Window',
    sub: '上下文窗口',
    line1: '模型单次推理处理信息的总容量约束；',
    line2: '输入与输出容量关系以具体模型和接口限制为准。',
    y: 250,
  },
  {
    name: '实际上下文',
    sub: 'Actual Context',
    line1: '本次推理真正送入模型的消息、历史、引用材料与输入',
    line2: '（常见接口以 system / user / assistant / tool 等角色承载）。',
    y: 374,
  },
  {
    name: 'Dify Context 字段',
    sub: 'LLM 节点配置项',
    line1: 'Dify LLM 节点中接收并绑定检索结果的配置字段；',
    line2: '经提示模板引用后写入现有消息角色，属配置槽而非新增 API 角色。',
    y: 498,
  },
]
</script>

<template>
  <p class="scope">{{ step === 0 ? '先区分三种概念' : step < 3 ? '验证 · 会议记录' : '验证 · 借阅助手' }}</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="三种上下文概念与实际送入模型的消息验证">
    <title>三种上下文概念与本轮实际输入</title>
    <desc v-if="step === 0">先区分 Context Window、实际上下文与 Dify 节点 Context 字段三个概念。</desc>
    <desc v-else-if="step < 3">两份纪要都可用，本轮用户消息只包含第一份，另有系统指令。</desc>
    <desc v-else>借阅助手在系统消息中引用节点 Context 字段绑定的检索结果，实际输入还含带入的历史与当前问题。</desc>

    <!-- Step 0: Concepts first (per §3.2 & K02) -->
    <g v-if="step === 0">
      <text x="64" y="184" style="font-size: 27px">界定三类“上下文”概念，明确单次推理的实际输入边界。</text>
      <g v-for="(c, i) in concepts" :key="c.name" :transform="`translate(64 ${c.y})`">
        <path d="M0 -24H1152" :class="i === 0 ? 'line' : 'fine'"/>
        <text y="16" class="heavy" :class="{ accent: i === 2 }" style="font-size: 26px">{{ c.name }}</text>
        <text y="50" class="hint">{{ c.sub }}</text>
        <text x="312" y="14" style="font-size: 23px">{{ c.line1 }}</text>
        <text x="312" y="50" style="font-size: 23px">{{ c.line2 }}</text>
      </g>
      <text x="64" y="638" class="heavy" style="font-size: 26px">区分三个递进状态：资料可用、本轮实际送入、模型有效利用。</text>
      <text x="64" y="678" class="source">system/user/assistant/tool 为典型消息接口角色示例，不同供应商 API 规范存在差异。</text>
    </g>

    <!-- Steps 1–3: Case verification -->
    <g v-else>
      <text v-if="step < 3" x="64" y="184" style="font-size: 27px">案例验证一：多份可用纪要中，本轮请求仅送入会议记录 A。</text>
      <text v-else x="64" y="184" style="font-size: 27px">案例验证二：节点 Context 须经提示模板引用，方写入本轮消息。</text>

      <text x="64" y="250" class="hint heavy">{{ step < 3 ? '两份可用纪要' : '借阅助手可用的资料' }}</text>
      <text x="526" y="250" class="hint heavy">本次调用的上下文窗口（示意）</text>
      <path class="fine" d="M64 268H439"/>
      <rect x="526" y="268" width="688" height="310" fill="none" stroke="var(--line)" stroke-width="2"/>
      <path d="M528 508H1212V577H528Z" fill="var(--tint)"/>
      <path d="M527 508H1213" class="line" stroke-dasharray="6 6"/>
      <text x="870" y="552" text-anchor="middle" class="hint">按模型与接口限制为输出留出空间</text>

      <g v-if="step < 3">
        <text x="64" y="321" style="font-size: 26px" class="heavy">会议记录 A</text>
        <text x="64" y="367" style="font-size: 25px">小周检查设备，时间还没定。</text>
        <text x="64" y="461" style="font-size: 26px" class="heavy">补充记录 B</text>
        <text x="64" y="507" style="font-size: 25px">小周确认周五前完成。</text>

        <text x="560" y="316" class="hint">系统消息 · 任务要求</text>
        <text x="560" y="359" style="font-size: 26px">提取已定事项，缺失的期限写“未明确”。</text>
        <text x="560" y="425" class="hint">用户消息 · 会议记录 A</text>
        <text x="560" y="468" style="font-size: 26px" :class="{ accent: step === 2, heavy: step === 2 }">小周检查设备，时间还没定。</text>
        <g v-if="step === 2">
          <path class="emphasis" d="M420 347H469Q477 347 477 355V440Q477 448 485 448H527"/>
          <path d="M513 441L527 448L513 455Z" fill="var(--blue)"/>
          <text x="64" y="551" class="hint">本轮未送入</text>
          <text x="64" y="644" class="heavy" style="font-size: 26px">记录 B 未进入本轮实际上下文，小周期限仍须输出“未明确”。</text>
        </g>
        <text v-else x="64" y="644" class="hint">记录 B 已补充日期；本轮推理仅可依据实际送入的消息集合。</text>
      </g>

      <g v-else>
        <text x="64" y="325" class="heavy" style="font-size: 26px">借阅指南的检索结果</text>
        <text x="64" y="367" class="hint">绑定到节点的 Context 字段</text>
        <text x="64" y="451" class="heavy" style="font-size: 26px">会话中的历史消息</text>
        <text x="64" y="493" class="hint">按节点记忆配置取用</text>
        <path d="M405 354H527" class="emphasis"/>
        <path d="M513 347L527 354L513 361Z" fill="var(--blue)"/>
        <path d="M398 437H455Q463 437 463 429V421Q463 413 471 413H527" class="line"/>
        <path d="M513 406L527 413L513 420Z" fill="var(--line)"/>

        <g class="hint">
          <text x="557" y="339">系统消息</text>
          <path d="M706 285H690V376H706" class="line"/>
          <text x="557" y="421">历史消息</text><text x="557" y="477">用户消息</text>
        </g>
        <g style="font-size: 24px">
          <text x="728" y="308">只依照指南中适用的条款回答。</text>
          <text x="728" y="361" class="accent heavy">在“我的借阅”中选择“申请续借”。</text>
          <text x="728" y="421">普通图书，未到期且无人预约。</text>
          <text x="728" y="477">我在哪里续借？</text>
        </g>
        <text x="64" y="640" style="font-size: 26px" class="heavy">节点 Context 经模板引用后合入系统消息，仍沿用既有消息角色。</text>
        <text x="64" y="678" class="source">长上下文中的干扰信息与位置效应可能影响利用效果（文献一般提醒，独立于本机实测）。</text>
      </g>
    </g>
  </svg>
</template>
