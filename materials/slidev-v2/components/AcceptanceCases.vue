<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const cases = [
  ['未说明', '先追问', '是否已被其他读者预约？', '缺少预约状态'],
  ['无人预约', '指引申请', '在“我的借阅”中选择“申请续借”。', '甲　表一第 2 行'],
  ['已被其他读者预约', '无法续借', '请按原到期日归还。', '乙　表一第 3 行'],
]
const conclusions = [
  '缺少预约状态时，先向读者确认。',
  '除资格判断外，读者还需要具体的申请入口。',
  '展开同次引用，核对书种、到期和预约状态。',
]
</script>

<template>
  <div class="salon">
    <p class="lead dialogue-lead"><DialogueAvatar speaker="user" :size="44"/>普通图书还没到期，能续借吗？在哪里申请？</p>
    <div class="case-conditions">
      <span>固定条件</span><b>普通图书</b><b>未到期</b>
      <span>变化条件</span><em>预约状态</em>
    </div>
    <table class="lab-table">
      <colgroup><col style="width:24%"><col style="width:53%"><col></colgroup>
      <thead><tr><th>预约状态</th><th>预期行为</th><th>验收依据</th></tr></thead>
      <tbody>
        <tr v-for="([state, decision, action, proof], i) in cases.slice(0, step + 1)" :key="state">
          <th>{{ state }}</th>
          <td>
            <div class="expected"><strong>{{ decision }}</strong><DialogueAvatar speaker="assistant" :size="38"/>{{ action }}</div>
          </td>
          <td>{{ proof }}</td>
        </tr>
      </tbody>
    </table>
    <p class="summary">{{ conclusions[step] }}</p>
  </div>
</template>

<style scoped>
.case-conditions { display: flex; gap: 38px; align-items: baseline; margin: 46px 0 37px; }
.case-conditions span { color: var(--muted); font-size: 21px; }
.case-conditions span:last-of-type { margin-left: 132px; }
.salon .lab-table tbody tr { height: 78px; }
.expected { display: flex; align-items: center; gap: 10px; }
.expected strong { min-width: 4.5em; color: var(--blue); }
</style>
