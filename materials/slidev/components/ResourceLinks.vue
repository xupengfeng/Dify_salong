<script setup>
import docs from '../official/figures.json'

const guides = [
  ['平台与知识库', [
    ['Dify 官方仓库', 'https://github.com/langgenius/dify'],
    ['Dify 入门', 'https://www.dify.ai/blog/get-started-with-dify'],
    ['工作流画布', 'https://www.dify.ai/workflows'],
    ['知识库管线', 'https://dify.ai/zh/rag'],
  ]],
  ['节点与变量', [
    ['问题分类器', 'https://docs.dify.ai/en/cloud/use-dify/nodes/question-classifier'],
    ['知识检索', 'https://docs.dify.ai/en/cloud/use-dify/nodes/knowledge-retrieval'],
    ['LLM 节点', 'https://docs.dify.ai/en/cloud/use-dify/nodes/llm'],
    ['回复节点', 'https://docs.dify.ai/en/cloud/use-dify/nodes/answer'],
  ]],
  ['发布与运行', [
    ['发布应用', 'https://docs.dify.ai/en/cloud/use-dify/publish/README'],
    ['应用日志', 'https://docs.dify.ai/en/cloud/use-dify/monitor/logs'],
    ['导出与导入 DSL', 'https://docs.dify.ai/en/cloud/use-dify/workspace/export-import-apps'],
    ['社区知识库问答 DSL（课后拆解）', 'https://github.com/svcvit/Awesome-Dify-Workflow/blob/e730ed3627e5fa56fc1668d995b83178b6b1181c/DSL/Document_chat_template.yml'],
  ]],
]
const tutorials = [...new Map(Object.values(docs.figures).map(f => [f.page, f])).values()]
const officialSlides = [[5, 5], [14, 14], [21, 18]].map(([page, original]) => ({
  ...docs.figures[original], slide: page,
}))
</script>
<template>
  <div class="resources">
    <div class="guide-grid">
      <section v-for="[title, links] in guides" :key="title">
        <h3>{{ title }}</h3>
        <a v-for="[label, url] in links" :key="url" :href="url" target="_blank" rel="noopener">{{ label }}</a>
      </section>
    </div>
    <section class="resource-row"><b>界面教程</b><div><a v-for="item in tutorials" :key="item.page" :href="'https://docs.dify.ai/' + item.page" target="_blank" rel="noopener">{{ item.doc }}</a></div></section>
    <section class="resource-row"><b>官方原图</b><div><a v-for="f in officialSlides" :key="f.slide" :title="f.label" :href="'https://github.com/langgenius/dify-docs/blob/' + docs.revision + '/' + f.asset" target="_blank" rel="noopener">第 {{ f.slide }} 页 · {{ f.label }}</a></div></section>
    <section class="resource-row"><b>制图与演讲</b><div><a href="https://gitforsci.github.io/website/ch-live-drawings.html" target="_blank" rel="noopener">Git for Scientists 手绘概念图</a><a href="https://speakerdeck.com/kkoisland/slides-slidev" target="_blank" rel="noopener">Slidev 手绘演讲示例</a><a href="https://github.com/LittleSound/talks-template" target="_blank" rel="noopener">Slidev 演讲模板</a></div></section>
    <p class="source-note"><a class="reference-link" href="/salon/figure-sources.html" target="_blank" rel="noopener">逐页构图与原版案例（R01–R07）</a>　课堂环境 Dify 1.18.0，实机图来自本地工作区。官方界面图取自文档修订 {{ docs.revision.slice(0,7) }}。</p>
    <p class="source-note">封面采用<a href="https://github.com/langgenius/dify/blob/a281f3aef71b5b93e048b142183a73f128054d63/web/public/logo/logo.svg" target="_blank" rel="noopener">Dify 官方标识</a>，配色参考<a href="https://www.dify.ai/brand-guidelines" target="_blank" rel="noopener">Dify 品牌指南</a>。</p>
  </div>
</template>
