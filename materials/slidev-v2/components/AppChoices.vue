<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const options = [
  { task: '每周整理会议待办', cue: '交一次纪要，拿到一份清单', interaction: '提交一份纪要 → 多步处理 → 返回清单', name: 'Workflow', label: '工作流' },
  { task: '读者追问“那被预约了呢？”', cue: '根据前一轮回答继续补充条件', interaction: '提问 → 回答 → 追问 → 再执行流程', name: 'Chatflow', label: '对话流' },
  { task: '解答常见问题', interaction: '围绕问题简单对话', name: 'Chatbot', label: '聊天助手' },
  { task: '按表单写一段活动简介', interaction: '按输入字段和要求生成内容', name: 'Text Generator', label: '文本生成' },
  { task: '按反馈另找可用会议室', interaction: '根据目标和反馈动态选择下一步', name: 'Agent', label: '智能体' },
]
</script>

<template>
  <p class="scope">Dify 1.18.0 经典工作室 · 选型示例</p>
  <div class="choices">
    <p class="ask">{{ step < 2 ? '两项任务都可以有多个步骤，用户怎样参与？' : '从交互方式和执行逻辑出发，选择合适的应用类型。' }}</p>
    <table>
      <colgroup><col style="width: 345px"><col style="width: 470px"><col></colgroup>
      <thead><tr><th>使用场景</th><th>交互与执行</th><th>适合的应用类型</th></tr></thead>
      <tbody>
        <tr v-for="(row, i) in options.slice(0, step < 2 ? 2 : 5)" :key="row.name"
            :class="{ compare: i < 2, chosen: step && i < 2 }">
          <th scope="row">{{ row.task }}</th>
          <td>{{ step ? row.interaction : row.cue }}</td>
          <td>
            <template v-if="step">
              <strong>{{ row.name }}</strong>{{ row.label }}
            </template>
            <span v-else class="blank" aria-label="待判断"></span>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="step === 0" class="options">
      <span v-for="label in ['聊天助手', '文本生成', '工作流', '对话流', '智能体']" :key="label">{{ label }}</span>
    </div>
    <p v-else-if="step === 1" class="explanation">
      工作流可包含条件和迭代。<br>
      对话流在每轮消息到来时重新执行，可以利用已有会话信息。
    </p>
    <p v-else class="caveat">任务需要按反馈选择后续行动时，再评估 Agent。调用工具本身不要求使用 Agent。</p>
  </div>
</template>

<style scoped>
.choices { position:absolute; inset: 154px 64px 32px; }
.choices .ask { font-size: 28px; margin-bottom: 26px; }
.choices table { width: 100%; table-layout: fixed; text-align: left; border-collapse: collapse; line-height: 1.35; }
.choices th, .choices td { padding: 0 10px; vertical-align: middle; }
.choices thead th { height: 51px; font-size: 21px; color: var(--muted); border-bottom: 2px solid var(--line); }
.choices tbody tr { font-size: 24px; height: 66px; border-bottom: 1.5px solid var(--rule); }
.choices tbody .compare { height: 77px; }
.choices tbody th { font-weight: 600; }
.choices td strong { margin-right: 16px; font-family: var(--digits); }
.choices .chosen td:last-child { color: var(--blue); font-weight: 700; }
.choices .blank { display: block; width: 198px; height: 24px; border-bottom: 2px dotted var(--line); }
.choices .options { margin: 95px 10px 0; display:flex; justify-content:space-between; font-size: 28px; }
.choices .explanation { margin: 60px 10px 0; line-height: 1.8; font-size: 27px; }
.choices .caveat { margin: 37px 10px 0; font-size: 23px; color: var(--muted); }
</style>
