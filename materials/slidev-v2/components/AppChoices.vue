<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const options = [
  { task: '每周整理会议待办', mode: '单次提交', cue: '交一次纪要，拿到一份清单', decision: '预设多步、条件与迭代流程', name: 'Workflow', label: '工作流' },
  { task: '读者追问“那被预约了呢？”', mode: '多轮会话', cue: '按前轮条件继续补充并重查', decision: '每轮重跑预设流程，按配置取历史', name: 'Chatflow', label: '对话流' },
  { task: '解答常见问题', mode: '多轮对话', decision: '基础提示词与轻量知识对话', name: 'Chatbot', label: '聊天助手' },
  { task: '按表单写活动简介', mode: '单次表单', decision: '按固定输入字段直接生成文本', name: 'Text Generator', label: '文本生成' },
  { task: '按反馈另找可用会议室', mode: '任务/多轮', decision: '按目标与工具反馈动态选下一步', name: 'Agent', label: '智能体' },
]
</script>

<template>
  <p class="scope">Dify 1.18.0 经典工作室</p>
  <div class="app-choices">
    <p class="choice-ask">{{ step < 2 ? '先判断交互形态（单次或多轮），再看需要预设编排还是动态决策。' : '沿“交互形态 × 执行决策”两项维度，确定应用起点。' }}</p>
    <table>
      <colgroup><col style="width: 332px"><col style="width: 142px"><col style="width: 382px"><col></colgroup>
      <thead><tr><th>使用场景</th><th>交互形态</th><th>执行与决策方式</th><th>选型起点</th></tr></thead>
      <tbody>
        <tr v-for="(row, i) in options.slice(0, step < 2 ? 2 : 5)" :key="row.name"
            :class="{ 'choice-compare': i < 2, 'choice-chosen': step && i < 2 }">
          <th scope="row">{{ row.task }}</th>
          <td>{{ row.mode }}</td>
          <td>{{ step ? row.decision : row.cue }}</td>
          <td>
            <strong>{{ row.name }}</strong>{{ row.label }}
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="step === 0" class="choice-explanation">
      会议待办的输入在单次提交时给齐。<br>
      借阅追问须结合上一轮的书种和到期状态，重新执行流程。
    </p>
    <p v-else-if="step === 1" class="choice-explanation">
      工作流适合确定步骤的批处理或表单任务，可含条件与迭代。<br>
      对话流在每轮新消息到来时重跑预设流程，可结合会话历史。
    </p>
    <p v-else class="choice-caveat">
      Workflow 与 Chatflow 均可调用工具或编排 Agent 节点。<br>
      仅当下一步行动须随外部反馈动态决定时，再评估 Agent 应用。
    </p>
  </div>
</template>

<style scoped>
.app-choices { position: absolute; inset: 154px 64px 32px; }
.choice-ask { font-size: 27px; margin-bottom: 22px; }
.app-choices table { width: 100%; table-layout: fixed; text-align: left; border-collapse: collapse; line-height: 1.35; }
.app-choices th, .app-choices td { padding: 0 10px; vertical-align: middle; }
.app-choices thead th { height: 48px; font-size: 21px; color: var(--muted); border-bottom: 2px solid var(--line); }
.app-choices tbody tr { font-size: 23px; height: 61px; border-bottom: 1.5px solid var(--rule); }
.app-choices tbody .choice-compare { height: 70px; }
.app-choices tbody th { font-weight: 600; }
.app-choices td strong { margin-right: 12px; font-family: var(--digits); }
.app-choices .choice-chosen td:last-child { color: var(--blue); font-weight: 700; }
.choice-explanation { margin: 54px 10px 0; line-height: 1.78; font-size: 26px; }
.choice-caveat { margin: 24px 10px 0; line-height: 1.58; font-size: 22px; color: var(--muted); }
</style>
