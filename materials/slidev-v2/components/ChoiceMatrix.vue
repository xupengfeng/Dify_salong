<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed } from 'vue'

const { $clicks: step } = useSlideContext()

const columns = ['用户要的结果', '模型与资料', '编排与决策', '工具与权限', '验收证据']
const tasks = [
  ['从纪要提取待办', 'LLM 读原文', 'Workflow', '无需业务接口', '字段能回指原句'],
  ['跨论文查出处', 'RAG ＋ LLM', '固定检索流程', '限授权文献', '结论对应原段'],
  ['多轮制度问答', 'RAG ＋ LLM', 'Chatflow', '限可用规则', '条件与条款相符'],
  ['按反馈另找房间', 'LLM 解析约束', 'Agent 可选', '只读日历与目录', '候选符合条件或按约停止'],
  ['查会议室空闲', '结构化查询即可', '预设查询', '日历只读', '指定时段的返回值'],
  ['提交会议室预订', '先核准参数', '固定确认流程', '授权写入', '有效预订回执'],
]
const col = computed(() => step.value === 1 ? 3 : step.value === 2 ? 4 : -1)
const guidance = [
  '整理会议待办，需要哪些模型和数据？',
  '查空闲和提交预订，分别需要什么权限？',
  '怎样证明会议室已经订好？',
  '如果要把待办直接写入项目系统，还要增加什么？',
  '先明确用户需要的结果，再选择数据、工具和编排方式。',
]
const findings = [
  '让模型直接阅读短纪要，核对负责人和期限能否对应到原句。',
  '用户确认房间和时段后，应用还需取得写权限才能提交。',
  '只有服务端返回了有效回执，才能告诉用户预订成功。',
  '增加有写权限的工具和用户确认步骤，写入后核对项目系统返回的任务编号。',
  '查询空闲看当时的返回值，确认预订要看服务端回执。',
]
</script>

<template>
  <div class="salon matrix">
    <p class="lead">{{ guidance[step] }}</p>
    <table>
      <colgroup><col style="width:201px"><col style="width:210px"><col style="width:197px"><col style="width:226px"><col></colgroup>
      <thead><tr><th v-for="(label,j) in columns" :key="label" :class="{ colFocus: j === col }">{{ label }}</th></tr></thead>
      <tbody>
        <tr v-for="(row,i) in tasks" :key="row[0]" :class="{ horizontal: step === 0 && i === 0 }">
          <td v-for="(text,j) in row" :key="j" :class="{
            strip: j === col, chosen: i >= 4 && (j === col || (step === 4 && j >= 3)),
            variant: step === 3 && i === 0 && (j === 0 || j >= 3),
          }">{{ text }}</td>
        </tr>
      </tbody>
    </table>
    <p class="summary">{{ findings[step] }}</p>
  </div>
</template>

<style scoped>
.matrix table { width:100%; table-layout:fixed; border-collapse:collapse; text-align:left; margin-top:15px; }
.matrix td, .matrix th { padding:0 11px; border-bottom:1.5px solid var(--rule); font-size:24px; white-space:nowrap; height:58px; }
.matrix th { font-weight:600; font-size:21px; color:var(--muted); height:53px; border-bottom:2px solid var(--line); }
.matrix td:first-child { font-weight:600; }
.matrix .horizontal, .matrix .strip, .matrix .variant { background: var(--tint); }
.matrix .chosen, .matrix .variant, .matrix .colFocus, .matrix .horizontal td:first-child { color:var(--blue); font-weight:700; }
.matrix .colFocus { border-bottom-color:var(--blue); }
.matrix .chosen { background: #DFE9FF; }
.matrix tr:nth-last-child(2) .chosen { border-top: 2px solid var(--blue); }
.matrix tr:last-child .chosen { border-bottom: 2px solid var(--blue); }
.matrix .summary { font-size:23px; }
</style>
