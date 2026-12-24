<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import DialogueShot from './DialogueShot.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const nodes = [
  { name: '用户输入', output: 'sys.query' },
  { name: '知识检索', output: '知识检索.result' },
  { name: '回答 LLM', output: 'LLM.text' },
  { name: '直接回复', output: '答复与引用' },
]
const candidates = [
  { pos: '#3', ref: '表一第 2 行', score: '0.72865', summary: '未到期且无人预约，可以申请续借' },
  { pos: '#4', ref: '表一第 3 行', score: '0.69210', summary: '未到期但已被预约，无法续借' },
  { pos: '#5', ref: '第二节', score: '0.55621', summary: '提交后打开借阅记录，核对到期日' },
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="四节点问答链、原问和检索片段传入回答模型、答复和引用核对">
    <title>最小 RAG 问答链配置与变量实证</title>
    <DialogueAvatar speaker="user" x="64" y="141"/>
    <text x="116" y="171" class="heavy" style="font-size:26px">普通图书还没到期，也没人预约，我在哪里续借？</text>

    <g v-if="!step">
      <text x="64" y="236" class="hint">从空白 Chatflow 开始，在用户输入与回答模型之间加入知识检索，选择 B 库。</text>
      <svg x="64" y="262" width="1152" height="160" viewBox="58 36 2368 329" overflow="hidden">
        <image href="/practicum/p29-graph.png" width="2484" height="402"/>
      </svg>
    </g>

    <!-- Each arrow along the main row is one execution edge. The dashed line is a variable reference. -->
    <g :transform="step ? 'translate(0 196)' : 'translate(0 466)'">
      <g v-for="(n, i) in nodes" :key="n.name" :transform="`translate(${64 + i * 300} 0)`">
        <rect width="252" height="74" :rx="i === 0 || i === nodes.length - 1 ? 37 : 8" :fill="i === 2 ? 'var(--tint)' : '#FFF'"
              :stroke="i === 2 ? 'var(--blue)' : 'var(--line)'" stroke-width="1.6"/>
        <text x="126" y="30" text-anchor="middle" class="heavy" :class="{ accent: i === 2 }" style="font-size:22px">{{ n.name }}</text>
        <text x="126" y="58" text-anchor="middle" class="hint p29-field">{{ n.output }}</text>
        <FlowArrow v-if="i < nodes.length - 1" :points="[[259, 37], [293, 37]]" kind="block" :head="13"
                   :color="i === 1 ? 'var(--blue)' : 'var(--line)'"/>
      </g>
      <FlowArrow :points="[[190, 79], [190, 118], [790, 118], [790, 81]]"
                 color="var(--blue)" :weight="2.4" dash="7 4"/>
      <text x="490" y="104" text-anchor="middle" class="accent heavy" style="font-size:18px">回答模型同时读取原问与检索片段</text>
    </g>

    <g v-if="!step">
      <text x="64" y="652" class="heavy" style="font-size:23px">将知识检索.result 绑定到 Context，在提示词中引用片段。直接回复读取 LLM.text 并启用引用。</text>
    </g>

    <g v-else-if="step === 1">
      <DialogueShot file="p29-query.jpg" x="106" y="351" :width="310" :user-y="34"
                    alt="读者原问及知识检索节点收到的查询"/>
      <text x="438" y="373" class="heavy" style="font-size:23px">原问直接用于检索，返回 3 段全文</text>
      <text x="438" y="414" class="hint">B 库混合检索，语义权重 0.7，关键词权重 0.3。</text>
      <text x="438" y="449" class="hint">库内 Top K = 3，应用节点 Top K = 4，两处分数阈值均关闭。</text>
      <g class="hint heavy" style="font-size:18px">
        <text x="450" y="502">片段</text>
        <text x="537" y="502">出处</text>
        <text x="770" y="502" text-anchor="end">检索分</text>
        <text x="813" y="502">内容摘要</text>
      </g>
      <path d="M438 515H1216" class="line"/>
      <g v-for="(c, i) in candidates" :key="c.pos" :transform="`translate(0 ${516 + i * 52})`">
        <rect v-if="!i" x="438" width="778" height="52" fill="var(--tint)"/>
        <text x="450" y="33" class="heavy" :class="{ accent: !i }" style="font-size:19px">{{ c.pos }}</text>
        <text x="537" y="33" style="font-size:19px">{{ c.ref }}</text>
        <text x="770" y="33" text-anchor="end" class="p29-field">{{ c.score }}</text>
        <text x="813" y="33" style="font-size:19px">{{ c.summary }}</text>
        <path d="M438 52H1216" class="fine"/>
      </g>
    </g>

    <g v-else>
      <text x="106" y="359" class="heavy" style="font-size:22px">助手的回答</text>
      <text x="608" y="359" class="heavy" style="font-size:22px">回答引用的原文　<tspan class="accent">片段 #3 对应表一第 2 行</tspan></text>
      <DialogueShot file="p29-run.jpg" x="106" y="376" :width="410" :crop="[0, 275, 371, 277]"
                    :assistant-y="294" alt="助手的回答与本次引用入口"/>
      <path d="M527 479 Q562 471.5 595 477 M582.5 468.5 Q589 473.5 595.5 477 Q589 480.5 582 486"
            fill="none" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <svg x="608" y="376" width="503" height="202" viewBox="0 0 351 141" overflow="hidden">
        <image href="/practicum/p29-clause.jpg" width="351" height="141"/>
      </svg>
      <text x="608" y="614" class="heavy" style="font-size:21px">普通图书未到期且无人预约，可在“我的借阅”申请续借。</text>
      <text x="608" y="657" class="hint" style="font-size:20px">本次只核对申请入口，助手没有读写个人账户。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p29-field { font: 600 19px Consolas, var(--sans); }
</style>
