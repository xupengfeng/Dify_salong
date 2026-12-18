<script setup>
import { useSlideContext } from '@slidev/client'
import { rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const rows = Object.values(rules).sort((a, b) => a.row - b.row)
const questions = [
  '分段边界决定一条检索结果能保留多少上下文。',
  '相邻片段重叠一行，仍然没有保留“同上”指代的书种。',
  '两处“同上”都指向第 1 行的“普通图书”。',
]
</script>

<template>
  <p class="scope">Chunking · L1 借阅指南</p>
  <div class="chunk-view">
    <p class="origin">第一节　表一</p>
    <table aria-label="借阅指南原表，按指代关系向上展开">
      <colgroup><col style="width: 112px"><col style="width: 208px"><col style="width: 362px"><col></colgroup>
      <thead><tr><th>行号</th><th>服务对象</th><th>当前状态</th><th>办理方式</th></tr></thead>
      <tbody>
        <tr v-for="entry in rows" :key="entry.row">
          <template v-if="step >= 3 - entry.row">
            <td>{{ entry.row }}</td>
            <td class="referent" :class="{ tracing: step >= 1, resolved: step >= 2 && entry.row === 1 }">
              {{ entry.row === 1 ? entry.subject : '同上' }}
              <svg v-if="entry.row > 1 && step >= 4 - entry.row"
                   viewBox="0 0 22 51" width="22" height="51" aria-hidden="true">
                <path d="M11 50V3M3 12L11 3L19 12" class="line"/>
              </svg>
            </td>
            <td>{{ entry.state }}</td>
            <td>{{ entry.action }}</td>
          </template>
          <td v-else colspan="4" class="omitted">…</td>
        </tr>
      </tbody>
    </table>

    <div v-if="step < 3" class="challenge">
      <p>{{ questions[step] }}</p>
      <p v-if="step === 2" class="suggestion">把来源、书种、适用条件和办理方式一起保留下来。</p>
    </div>
    <template v-else>
      <p class="caption">清洗时补全指代，分段时保留完整条件与出处</p>
      <div v-for="id in ['甲', '乙']" :key="id" class="fragment">
        <strong>{{ id }}</strong>
        <span>表一第 {{ rules[id].row }} 行</span>
        <b>{{ rules[id].subject }}</b>
        <span>{{ rules[id].state }}</span>
        <span>{{ rules[id].action }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.chunk-view { position: absolute; inset: 164px 64px 34px; }
.origin { font-size: 22px; font-weight: 700; margin-bottom: 10px; }
.chunk-view table { width: 100%; table-layout: fixed; border-collapse: collapse; text-align: left; font-size: 24px; }
.chunk-view th, .chunk-view td { padding: 0 12px; height: 60px; border-bottom: 1.5px solid var(--rule); }
.chunk-view th { background: #f3f5f8; font-size: 21px; height: 49px; border-bottom: 2px solid var(--line); }
.chunk-view th:first-child, .chunk-view td:first-child { text-align: center; }
.chunk-view td.omitted { color: var(--note); text-align: left; padding-left: 47px; }
.referent { position: relative; }
.referent svg { position: absolute; right: 33px; top: -26px; }
.tracing { font-weight: 700; }
.resolved, .fragment b { color: var(--blue); }
.challenge { margin-top: 72px; font-size: 30px; font-weight: 700; }
.challenge .suggestion { margin-top: 19px; font-size: 25px; font-weight: 400; }
.caption { font-size: 23px; color: var(--muted); margin: 32px 0 14px; }
.fragment {
  display: grid; grid-template-columns: 56px 151px 130px 362px 1fr;
  align-items: center; padding-left: 10px; height: 67px;
  border-top: 1.5px solid var(--rule); font-size: 24px;
}
.fragment strong { font-size: 28px; }
</style>
