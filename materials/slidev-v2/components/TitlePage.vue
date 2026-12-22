<script setup>
const topics = ['平台认知', '核心原理', '应用设计', '问答助手实战', '场景迁移']
</script>

<template>
  <div class="title-page">
    <div>
      <h1><img src="/dify.svg" alt="Dify">与大模型应用开发</h1>
      <p class="subtitle">核心原理、平台能力与实践</p>
      <p class="example">以图书馆借阅问答助手为例</p>
    </div>
    <ol aria-label="课程导览">
      <li v-for="(topic, i) in topics" :key="topic">
        <span>{{ String(i + 1).padStart(2, '0') }}</span>{{ topic }}
      </li>
    </ol>
  </div>
</template>

<style scoped>
.title-page { padding: 0 64px 64px; height: 100%; display: grid; grid-template-rows: 1fr auto; align-items: center; }
.title-page h1 { display: flex; align-items: center; gap: 25px; font-size: 64px; font-weight: 700; line-height: 1.32; }
.title-page img { width: 160px; height: auto; }
.title-page .subtitle { font-size: 42px; font-weight: 600; color: var(--blue); margin-top: 24px; }
.title-page .example { font-size: 27px; color: var(--muted); margin-top: 28px; }
.title-page ol { list-style: none; display: flex; justify-content: space-between; color: var(--muted); }
.title-page li { display: flex; align-items: baseline; gap: 14px; font-size: 24px; }
.title-page li:first-child { font-weight: 700; color: var(--blue); }
.title-page span { font: 600 20px/1 var(--digits); font-variant-numeric: tabular-nums; }
</style>
