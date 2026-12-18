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
  '从待办提取看一项需求如何组合模型、资料和执行流程。',
  '同一间会议室，查询空闲和提交预订需要不同的权限。',
  '查询空闲看指定时段的返回值，预订成功看有效回执。',
  '需求变化　把第一行的待办直接写入项目系统。',
  '选型从交付结果出发，同时核对数据来源、决策方式、操作权限和验收证据。',
]
const findings = [
  '当前纪要已包含所需资料。先按固定规则提取，再把负责人和期限逐项对回原句。',
  '只读权限支持查询。写入还要有明确授权，并在操作前核准对象和参数。',
  '空闲状态只在查询时成立。确认预订成功须核对服务端回执。',
  '增加写入工具和确认步骤，核对任务编号。无须仅为写入就增加知识库或 Agent。',
  '固定流程也能调用工具。下一步需要依据反馈动态选择时，再评估 Agent。',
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
.matrix .horizontal, .matrix .strip, .matrix .variant, .matrix .chosen { background: var(--tint); }
.matrix .chosen, .matrix .variant, .matrix .colFocus, .matrix .horizontal td:first-child { color:var(--blue); font-weight:700; }
.matrix .colFocus { border-bottom-color:var(--blue); }
</style>
