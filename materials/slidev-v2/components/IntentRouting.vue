<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import DialogueShot from './DialogueShot.vue'
import FlowArrow from './FlowArrow.vue'
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const routes = [
  {
    intent: '规则问答', question: '普通图书还没到期，也没人预约，我在哪里续借？',
    action: '检索、回答 LLM、直接回复', count: 5,
    path: [[352, 335], [382, 335], [382, 268], [409, 268]], file: 'p30-rule.jpg', crop: [10, 86, 336, 392],
    width: 364, userY: 36, assistantY: 333,
  },
  {
    intent: '询问用法', question: '你能帮我做什么？',
    action: '直接回复 2，说明助手用法', count: 3,
    path: [[358, 357], [409, 357]], file: 'p30-help.jpg', crop: [0, 0, 358, 310],
    width: 398, userY: 28, assistantY: 245,
  },
  {
    intent: '请求代办', question: '请直接帮我续借这本书。',
    action: '直接回复 3，拒绝代办', count: 3,
    path: [[352, 379], [382, 379], [382, 446], [409, 446]], file: 'p30-action.jpg', crop: [0, 0, 358, 284],
    width: 398, userY: 28, assistantY: 245,
  },
]
const current = computed(() => routes[3 - step.value])
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="七节点 Chatflow 原生画布与三次独立运行的执行路径">
    <title>意图分类路由与互斥执行路径</title>

    <g v-if="!step">
      <text x="64" y="172" class="heavy" style="font-size:24px">
        绿色标记来自多次预览。三次提问各用一个新会话，每次只走一条路径。
      </text>
      <rect x="64" y="200" width="1152" height="344" fill="#14171C"/>
      <svg x="108" y="202" width="1064" height="340" viewBox="68 69 3324 1062" overflow="hidden">
        <image href="/practicum/p30-graph.png" width="3460" height="1202"/>
      </svg>
      <g v-for="(r, i) in routes" :key="r.intent" :transform="`translate(${64 + i * 392} 588)`">
        <text class="heavy" style="font-size:22px">{{ r.intent }}</text>
        <text x="360" text-anchor="end" class="accent heavy" style="font-size:20px">{{ r.count }} 步</text>
        <path d="M0 16H360" class="fine"/>
        <text y="56" class="hint">{{ r.action }}</text>
      </g>
    </g>

    <g v-else>
      <DialogueAvatar speaker="user" x="64" y="138"/>
      <text x="116" y="168" class="heavy" style="font-size:25px">{{ current.question }}</text>
      <rect x="64" y="321" width="104" height="72" rx="7" fill="#F8FAFC" stroke="var(--line)" stroke-width="1.5"/>
      <text x="116" y="364" text-anchor="middle" class="heavy" style="font-size:20px">用户输入</text>
      <FlowArrow :points="[[174, 357], [200, 357]]" color="var(--blue)" kind="block" :head="12"/>
      <path d="M222 314H336L352 357L336 400H222L206 357Z" stroke-linejoin="round"
            fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <text x="279" y="350" text-anchor="middle" class="accent heavy" style="font-size:21px">问题分类器</text>
      <text x="279" y="380" text-anchor="middle" class="hint" style="font-size:18px">调用模型</text>

      <g v-for="(r, i) in routes" :key="r.intent">
        <FlowArrow :points="r.path" :color="current === r ? 'var(--blue)' : '#94A3B8'"
                   :weight="current === r ? 4 : 2" :head="current === r ? 14 : 10"
                   :dash="current === r ? null : '6 4'"/>
        <g :transform="`translate(416 ${232 + i * 89})`">
          <rect width="322" height="72" rx="7" :fill="current === r ? 'var(--tint)' : '#FFF'"
                :stroke="current === r ? 'var(--blue)' : 'var(--rule)'" stroke-width="1.5"/>
          <text x="16" y="29" class="heavy" :class="{ accent: current === r }" style="font-size:21px">{{ r.intent }}</text>
          <text x="306" y="29" text-anchor="end" class="heavy" :class="{ accent: current === r }" style="font-size:18px">{{ r.count }} 步</text>
          <text x="16" y="57" class="hint" style="font-size:18px">{{ r.action }}</text>
        </g>
      </g>

      <g v-if="step < 3">
        <path d="M64 512H738" class="fine"/>
        <text x="64" y="557" class="heavy" style="font-size:23px">{{ step === 1 ? '读者提出代办要求，助手说明自己没有账户操作权限。' : '读者询问助手用法，助手列出能回答的问题和所需条件。' }}</text>
        <text x="64" y="605" class="hint">分类器已调用模型，后续的知识检索和回答模型均未执行。</text>
        <text x="64" y="652" class="accent heavy" style="font-size:22px">分类只决定路由，业务权限由服务端核验。</text>
      </g>
      <g v-else>
        <text x="64" y="533" class="heavy" style="font-size:21px">回答引用的原文　片段 #3 对应表一第 2 行</text>
        <svg x="64" y="552" width="516" height="109" viewBox="0 0 349 74" overflow="hidden">
          <image href="/practicum/p30-source.jpg" width="349" height="74"/>
        </svg>
        <text x="606" y="590" class="heavy" style="font-size:19px">分类只决定路由，</text>
        <text x="606" y="624" class="accent heavy" style="font-size:19px">权限由服务端核验。</text>
      </g>

      <text :x="1216 - current.width" y="214" class="heavy" style="font-size:21px">执行记录与回答</text>
      <DialogueShot :file="current.file" :x="1216 - current.width" y="232" :width="current.width"
                    :crop="current.crop" :user-y="current.userY" :assistant-y="current.assistantY"
                    :alt="current.intent + '的执行记录与回答'"/>
    </g>
  </svg>
</template>
