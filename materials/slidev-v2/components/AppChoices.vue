<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const options = [
  { task: '每周整理会议待办', mode: '单次提交', cue: '提交一份纪要，输出待办清单', decision: '按预设步骤执行，可分支或迭代', name: 'Workflow', label: '工作流' },
  { task: '读者追问', quote: '“那被预约了呢？”', mode: '多轮会话', cue: '沿用已知条件，更新后重新检索', decision: '每轮执行预设流程，按需读历史', name: 'Chatflow', label: '对话流' },
  { task: '解答常见问题', mode: '多轮对话', decision: '基础提示词与轻量知识对话', name: 'Chatbot', label: '聊天助手' },
  { task: '按表单写活动简介', mode: '单次表单', decision: '按固定输入字段直接生成文本', name: 'Text Generator', label: '文本生成' },
  { task: '按反馈另找可用会议室', mode: '任务或多轮', decision: '根据工具反馈选择下一步', name: 'Agent', label: '智能体' },
]
</script>

<template>
  <div class="app-choices">
    <p class="choice-ask">{{ step < 2 ? '整理会议待办和回答读者追问，分别需要哪种应用？' : '用户怎样提供信息？谁来决定下一步？' }}</p>
    <table>
      <colgroup><col style="width: 354px"><col style="width: 142px"><col style="width: 360px"><col></colgroup>
      <thead><tr><th>使用场景</th><th>交互形态</th><th>执行与决策方式</th><th>选型起点</th></tr></thead>
      <tbody>
        <tr v-for="(row, i) in options.slice(0, step < 2 ? 2 : 5)" :key="row.name"
            :class="{ 'choice-chosen': step && i < 2 }">
          <th scope="row">
            <span v-if="row.quote" class="reader-example">{{ row.task }}<DialogueAvatar speaker="user" :size="34"/>{{ row.quote }}</span>
            <template v-else>{{ row.task }}</template>
          </th>
          <td>{{ row.mode }}</td>
          <td>{{ step ? row.decision : row.cue }}</td>
          <td>
            <template v-if="step"><strong>{{ row.name }}</strong>{{ row.label }}</template>
            <span v-else>？</span>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="step === 0" class="choice-explanation">
      会议待办的输入在单次提交时完整给定。<br>
      借阅追问须承接首轮书种与到期状态，在会话内重新检索。
    </p>
    <p v-else-if="step === 1" class="choice-explanation">
      Workflow 适用于确定步骤的批处理或表单任务，支持条件与迭代。<br>
      Chatflow 在每轮新消息到来时重跑预设编排，并按节点配置引入历史。
    </p>
  </div>
</template>

<style scoped>
.app-choices { position: absolute; inset: 154px 64px 32px; }
.choice-ask { font-size: 27px; margin-bottom: 22px; }
.app-choices table { width: 100%; table-layout: fixed; text-align: left; border-collapse: collapse; line-height: 1.35; }
.app-choices th, .app-choices td { padding: 0 10px; vertical-align: middle; }
.app-choices thead th { height: 48px; font-size: 21px; color: var(--muted); border-bottom: 2px solid var(--line); }
.app-choices tbody tr { font-size: 23px; height: 80px; border-bottom: 1.5px solid var(--rule); }
.app-choices tbody th { font-weight: 600; }
.reader-example { display: flex; align-items: center; gap: 5px; font-size: 22px; }
.app-choices td strong { margin-right: 12px; font-family: var(--digits); }
.app-choices .choice-chosen td:last-child { color: var(--blue); font-weight: 700; }
.choice-explanation { margin: 54px 10px 0; line-height: 1.78; font-size: 26px; }
</style>
