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
  '以会议待办提取为例，说明业务需求如何映射至最小必要技术组合。',
  '面向同一会议室，查询空闲与提交预订对应不同的系统操作权限。',
  '查询空闲核验指定时点返回值，提交预订须核验服务端有效回执。',
  '需求变更：将待办结果直接写入项目系统，仅增补必要能力。',
  '最小必要组合原则：从业务需求出发，按数据来源、决策复杂度、权限与验收证据选型。',
]
const findings = [
  '短纪要已包含全部原文，LLM 直读即可满足需求；验收时将负责人与期限逐项回指原句。',
  '只读权限支持状态查询；写操作须具备明确授权，并在提交前经本人核准对象与参数。',
  '空闲状态仅在查询时点成立；确认预订成功须核验服务端返回的有效回执。',
  '写入项目系统时增配授权写工具、确认环节与任务编号回执，无须同步引入 RAG 或 Agent。',
  '结构化查询未必用 LLM，短文档未必用 RAG，固定工具调用未必用 Agent；依反馈动态决策再选 Agent。',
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
.matrix .summary { font-size:23px; }
</style>
