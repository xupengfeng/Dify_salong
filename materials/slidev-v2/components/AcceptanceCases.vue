<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const cases = [
  ['读者未说明', '只追问是否已被其他读者预约。', '缺少决定性条件'],
  ['无人预约', '在“我的借阅”中选择“申请续借”。', '甲　表一第 2 行'],
  ['已被其他读者预约', '无法续借，请按原到期日归还。', '乙　表一第 3 行'],
]
const conclusions = [
  '缺少读者的预约状态时，即使两条规定齐全，也不能替读者选择其中一条。',
  '读者还问了办理入口。只回答“可以”没有满足完整需求。',
  '办理结论随预约状态反转。展开同次引用，逐项核对书种、到期状态与预约状态。',
]
</script>

<template>
  <div class="salon">
    <p class="lead">普通图书还没到期，能续借吗？如果能，在哪里申请？</p>
    <div class="case-conditions">
      <span>固定条件</span><b>普通图书</b><b>未到期</b>
      <span>变化条件</span><em>预约状态</em>
    </div>
    <table class="lab-table">
      <colgroup><col style="width:25%"><col style="width:48%"><col></colgroup>
      <thead><tr><th>预约状态</th><th>预期行为</th><th>验收依据</th></tr></thead>
      <tbody>
        <tr v-for="([state, action, proof], i) in cases.slice(0, step + 1)" :key="state" :class="{ current: i === step }">
          <th>{{ state }}</th><td>{{ action }}</td><td>{{ proof }}</td>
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
</style>
