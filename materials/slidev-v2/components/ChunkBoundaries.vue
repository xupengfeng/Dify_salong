<script setup>
import { useSlideContext } from '@slidev/client'
import { rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const rows = Object.values(rules).sort((a, b) => a.row - b.row)
const questions = [
  '分段边界决定单条检索结果所保留的语义上下文。',
  '相邻重叠（Overlap）可保留局部上下文，未必覆盖跨行表头或连续“同上”。',
  '两处“同上”均指向第 1 行“普通图书”；块过短易丢条件，过长易混入相反规则。',
]
</script>

<template>
  <p class="scope">文档治理与 Chunking · L1 借阅指南</p>
  <div class="chunk-view">
    <p class="chunk-origin">第一节　表一</p>
    <table aria-label="借阅指南原表，按指代关系向上展开">
      <colgroup><col style="width: 112px"><col style="width: 208px"><col style="width: 362px"><col></colgroup>
      <thead><tr><th>行号</th><th>服务对象</th><th>当前状态</th><th>办理方式</th></tr></thead>
      <tbody>
        <tr v-for="entry in rows" :key="entry.row">
          <template v-if="step >= 3 - entry.row">
            <td>{{ entry.row }}</td>
            <td class="chunk-referent" :class="{ 'chunk-tracing': step >= 1, 'chunk-resolved': step >= 2 && entry.row === 1 }">
              {{ entry.row === 1 ? entry.subject : '同上' }}
              <svg v-if="entry.row > 1 && step >= 4 - entry.row"
                   viewBox="0 0 22 46" width="22" height="46" aria-hidden="true">
                <path d="M11 45V3M3 11L11 3L19 11" class="line"/>
              </svg>
            </td>
            <td>{{ entry.state }}</td>
            <td>{{ entry.action }}</td>
          </template>
          <td v-else colspan="4" class="chunk-omitted">…</td>
        </tr>
      </tbody>
    </table>

    <div v-if="step < 3" class="chunk-challenge">
      <p>{{ questions[step] }}</p>
      <p v-if="step === 2" class="chunk-suggestion">先完成文档治理（解析、清洗、指代补全与出处保留），再设定分段与索引参数。</p>
    </div>

    <template v-else>
      <div class="chunk-layers">
        <div>
          <strong>① 文档治理（分段前）</strong>
          <p>解析文本、清洗噪声、补全“同上”指代并保留节/表/行出处。</p>
        </div>
        <div>
          <strong>② 分段与索引（建库时）</strong>
          <p>分隔符优先划界，以块长上限与重叠控制粒度，保单段完整。</p>
        </div>
      </div>
      <div v-for="id in ['甲', '乙']" :key="id" class="chunk-fragment">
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
.chunk-view { position: absolute; inset: 162px 64px 32px; }
.chunk-origin { font-size: 21px; font-weight: 700; margin-bottom: 8px; }
.chunk-view table { width: 100%; table-layout: fixed; border-collapse: collapse; text-align: left; font-size: 23px; }
.chunk-view th, .chunk-view td { padding: 0 12px; height: 53px; border-bottom: 1.5px solid var(--rule); }
.chunk-view th { background: #f3f5f8; font-size: 20px; height: 46px; border-bottom: 2px solid var(--line); }
.chunk-view th:first-child, .chunk-view td:first-child { text-align: center; }
.chunk-view td.chunk-omitted { color: var(--note); text-align: left; padding-left: 47px; }
.chunk-referent { position: relative; }
.chunk-referent svg { position: absolute; right: 33px; top: -22px; }
.chunk-tracing { font-weight: 700; }
.chunk-resolved, .chunk-fragment b { color: var(--blue); }
.chunk-challenge { margin-top: 64px; font-size: 28px; font-weight: 700; line-height: 1.48; }
.chunk-suggestion { margin-top: 18px; font-size: 24px; font-weight: 400; color: var(--muted); }
.chunk-layers {
  display: grid; grid-template-columns: 1fr 1fr; gap: 36px;
  margin: 22px 0 16px; padding: 14px 18px; background: var(--tint); border-left: 3px solid var(--blue);
}
.chunk-layers strong { display: block; font-size: 21px; color: var(--blue); margin-bottom: 4px; }
.chunk-layers p { font-size: 19px; line-height: 1.42; color: var(--ink); }
.chunk-fragment {
  display: grid; grid-template-columns: 56px 151px 130px 362px 1fr;
  align-items: center; padding-left: 10px; height: 58px;
  border-top: 1.5px solid var(--rule); font-size: 23px;
}
.chunk-fragment strong { font-size: 27px; }
</style>
