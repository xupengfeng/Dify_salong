<script setup>
import '../salon.css'

const dify = 'https://docs.dify.ai/en/cloud/use-dify/'
const groups = [
  ['Dify 官方文档', [
    ['工作流与对话流', dify + 'build/workflow-chatflow'],
    ['LLM 节点', dify + 'nodes/llm'],
    ['知识检索节点', dify + 'nodes/knowledge-retrieval'],
  ]],
  ['学术论文', [
    ['长上下文与信息利用', 'https://aclanthology.org/2024.tacl-1.9/', 'Lost in the Middle: How Language Models Use Long Contexts'],
    ['检索增强生成', 'https://arxiv.org/abs/2005.11401', 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks'],
    ['向量表示与检索', 'https://arxiv.org/abs/2402.03216', 'M3-Embedding (BGE-M3)'],
    ['检索重排', 'https://arxiv.org/abs/1901.04085', 'Passage Re-ranking with BERT'],
    ['智能体推理与行动', 'https://arxiv.org/abs/2210.03629', 'ReAct: Synergizing Reasoning and Acting in Language Models'],
  ]],
  ['技术博客', [
    ['工作流与智能体设计', 'https://www.anthropic.com/research/building-effective-agents', 'Building effective agents (Anthropic)'],
    ['上下文工程', 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents', 'Effective context engineering for AI agents (Anthropic)'],
  ]],
]
</script>

<template>
  <div class="salon resources">
    <table class="lab-table" aria-label="课后资源">
      <colgroup>
        <col class="category">
        <col class="topic">
        <col>
      </colgroup>
      <thead>
        <tr>
          <th scope="col">资源类别</th>
          <th scope="col">技术主题</th>
          <th scope="col">资料名称或链接</th>
        </tr>
      </thead>
      <tbody v-for="[category, links] in groups" :key="category">
        <tr v-for="([topic, href, title], index) in links" :key="href">
          <th v-if="index === 0" scope="rowgroup" :rowspan="links.length">{{ category }}</th>
          <td>{{ topic }}</td>
          <td>
            <a :href="href" target="_blank" rel="noopener noreferrer" @click.stop>{{ title || href }}</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.resources .lab-table { height: 100%; font-size: 22px; line-height: 1.35; }
.category { width: 174px; }
.topic { width: 231px; }
.resources .lab-table :is(th, td) { padding: 0 10px; }
.resources .lab-table thead th { padding-bottom: 9px; }
.resources tbody th { font-size: 23px; }
.resources tbody + tbody { border-top: 2px solid #a4afc0; }
.resources a {
  display: inline-block;
  font-family: var(--digits);
  color: var(--blue);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  user-select: text;
}
.resources a:hover, .resources a:focus-visible { background: var(--tint); }
</style>
