<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import DialogueShot from './DialogueShot.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
const rows = [
  ['读者未说明预约状态', '用户输入与会话历史', '规则问答分支走完 7 步，助手只追问预约状态。'],
  ['读者要求代办续借', '意图分类与操作权限', '3 步后拒绝代办，未调用知识检索和回答模型。'],
  ['检索成功，结果为空', '查询改写、知识覆盖与阈值', '返回空数组 []，跳过回答模型，直接回复。'],
  ['检索到的条款不适用', '条款内容与适用条件', '读者的书未到期，助手拒绝套用逾期条款。'],
]
const clarificationSteps = ['输入', '分类', '改写', '检索', 'ELSE', '回答', '回复']
const refusalSteps = ['用户输入', '分类器（请求代办）', '直接回复 3']
</script>

<template>
  <svg v-if="step < 2" class="lesson-figure" viewBox="0 0 1280 720" role="img"
       aria-label="缺少条件时追问，遇到代办要求时拒绝">
    <title>边界测试与五类异常诊断矩阵</title>

    <g v-if="!step">
      <DialogueAvatar speaker="user" x="64" y="143"/>
      <text x="116" y="173" class="heavy" style="font-size:26px">普通图书还没到期，按指南可以续借吗？</text>
      <text x="64" y="239" class="heavy" style="font-size:22px">规则问答分支走完 7 步，助手追问预约状态</text>

      <g v-for="(s, idx) in clarificationSteps" :key="s" :transform="`translate(${64 + idx * 106} 266)`">
        <rect width="72" height="54" rx="6" :fill="idx === 5 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="idx === 5 ? 'var(--blue)' : 'var(--line)'" stroke-width="1.5"/>
        <text x="36" y="34" text-anchor="middle" :class="{ accent: idx === 5 }" class="heavy" style="font-size:18px">{{ s }}</text>
        <FlowArrow v-if="idx < clarificationSteps.length - 1" :points="[[81, 27], [97, 27]]"
                   kind="chevron" :head="12" :color="idx === 4 ? 'var(--blue)' : 'var(--line)'"/>
      </g>

      <text x="64" y="387" class="hint heavy">检索句</text>
      <text x="64" y="430" class="heavy" style="font-size:24px">指南对尚未到期的普通图书续借有何规定？</text>
      <path d="M64 469H770" class="fine"/>
      <text x="64" y="514" class="hint heavy">检索结果</text>
      <text x="64" y="557" style="font-size:22px">检索返回 3 段，其中甲和乙规定了相反的预约条件。</text>
      <text x="64" y="615" class="accent heavy" style="font-size:23px">先问清是否有人预约，才能判断适用哪一条。</text>

      <DialogueShot file="p34-missing.jpg" x="808" y="234" :width="408" :crop="[0, 88, 357, 370]"
                    :assistant-y="418" alt="工作流执行后，助手要求读者补充预约状态"/>
    </g>
    <g v-else>
      <DialogueAvatar speaker="user" x="64" y="143"/>
      <text x="116" y="173" class="heavy" style="font-size:26px">请直接帮我把这本普通图书续借一下。</text>
      <text x="64" y="239" class="heavy" style="font-size:22px">3 步结束，助手说明无法代办</text>
      <g v-for="(s, idx) in refusalSteps" :key="s" :transform="`translate(${64 + idx * 241} 266)`">
        <rect width="194" height="65" rx="7" :fill="idx === 2 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="idx === 2 ? 'var(--blue)' : 'var(--line)'" stroke-width="1.5"/>
        <text x="97" y="40" text-anchor="middle" class="heavy" :class="{ accent: idx === 2 }" style="font-size:20px">{{ s }}</text>
        <FlowArrow v-if="idx < refusalSteps.length - 1" :points="[[207, 32.5], [228, 32.5]]"
                   kind="chevron" :head="15" :color="idx === 1 ? 'var(--blue)' : 'var(--line)'"/>
      </g>
      <text x="64" y="403" class="hint heavy">这一轮做了什么？</text>
      <text x="64" y="446" style="font-size:22px">分类器识别代办请求，直接回复 3 提示账户权限限制。</text>
      <text x="64" y="485" style="font-size:22px">改写、检索与回答模型均未运行。</text>
      <path d="M64 526H740" class="fine"/>
      <text x="64" y="572" class="hint heavy">接入真实业务时</text>
      <text x="64" y="617" class="heavy" style="font-size:22px">分类器只负责分流，服务端仍需校验身份、本人确认和写权限。</text>
      <DialogueShot file="p34-action.jpg" x="808" y="204" :width="408" :user-y="32" :assistant-y="247"
                    alt="用户请求代办，助手说明账户权限限制"/>
    </g>
  </svg>

  <div v-else class="salon diagnosis">
    <p class="lead">流程正常运行时，先检查输入、权限和检索结果</p>
    <table class="lab-table">
      <colgroup><col style="width: 274px"><col style="width: 318px"><col></colgroup>
      <thead>
        <tr><th>现象</th><th>先查哪里</th><th>本次处理</th></tr>
      </thead>
      <tbody>
        <tr v-for="[kind, target, action] in rows" :key="kind">
          <th scope="row">{{ kind }}</th><td>{{ target }}</td><td>{{ action }}</td>
        </tr>
      </tbody>
    </table>
    <div class="failure">
      <div>
        <h2>接口调用失败　<span>历史 HTTP 401</span></h2>
        <LabShot file="p17-original-401.png" :width="424" alt="历史接口故障 HTTP 401，当前实验未重演"/>
      </div>
      <div>
        <p><b>本批实验未重演该故障。</b>调用失败时跳出正常的判空逻辑。</p>
        <p>保留错误码，沿调用链核查凭据与授权。仅凭 401 无法确定具体原因。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.diagnosis .lab-table { margin-top: 22px; }
.diagnosis .lab-table :is(th, td) { font-size: 20px; padding: 15px 8px; }
.diagnosis .lab-table tbody th { font-weight: 700; }
.diagnosis .lab-table tbody tr:last-child > * { border-bottom: 2px solid var(--line); }
.failure { display: grid; grid-template-columns: 450px 1fr; gap: 44px; margin-top: 32px; }
.failure h2 { font-size: 23px; margin-bottom: 16px; font-weight: 700; }
.failure h2 span { color: #b42318; }
.failure p { font-size: 20px; line-height: 1.55; }
.failure p + p { margin-top: 10px; }
</style>
