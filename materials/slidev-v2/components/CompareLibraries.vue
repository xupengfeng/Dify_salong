<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
const libs = [
  { name: 'A 库', setup: '原表 · 向量检索', file: '17-a.jpg', chunk: '07', score: '向量分 0.81' },
  { name: 'A′ 库', setup: '清洗稿 · 向量检索', file: 'p17-a-prime.jpg', chunk: '03', score: '向量分 0.81' },
  { name: 'B 库', setup: '清洗稿 · 混合检索', file: '17-b.jpg', chunk: '03', score: '混合分 0.73' },
]
</script>

<template>
  <div class="salon">
    <p class="lead dialogue-lead"><DialogueAvatar speaker="user" :size="44"/>普通图书还没到期，也没人预约，我在哪里续借？</p>
    <div class="comparisons">
      <section v-for="(lib, i) in libs.slice(0, step + 2)" :key="lib.file">
        <h2>{{ lib.name }}<span>{{ lib.setup }}</span></h2>
        <LabShot :file="lib.file" :crop="[427,48,358,152]" :width="368" :alt="lib.name + '首位命中表一第 2 行'"/>
        <div class="score"><b>片段 {{ lib.chunk }}</b><span>{{ lib.score }}</span></div>
        <p v-if="i === 0">书种写作“<b class="missing">同上</b>”，需要回看原表第 1 行才能确认是普通图书。</p>
        <p v-else>写明“<em>普通图书</em>”和“未到期且无人预约”，单看这一段就能核对适用条件。</p>
      </section>
      <section v-if="!step" class="prompt">
        <h2>B 库<span>清洗稿 · 混合检索</span></h2>
        <p>如果换成混合检索，<br>第一条结果会改变吗？</p>
      </section>
    </div>
    <p class="summary" v-if="!step">A 和 A′ 都先找到表一第 2 行。A′ 同时调整了文档清洗和分段方式。</p>
    <p class="summary" v-else>三库首位都命中表一第 2 行。<em>向量分与混合分不能直接比较。</em></p>
  </div>
</template>

<style scoped>
.comparisons { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 30px; }
.comparisons h2, .comparisons .score { display: flex; align-items: baseline; justify-content: space-between; }
.comparisons h2 { font-size: 26px; margin-bottom: 14px; font-weight: 700; }
.comparisons span { color: var(--muted); font-size: 19px; font-weight: 500; }
.comparisons .score { font-size: 21px; border-bottom: 1.5px solid var(--rule); padding: 10px 0; }
.comparisons p { font-size: 21px; line-height: 1.52; margin-top: 14px; }
.comparisons .missing { color: #b42318; }
.prompt { color: var(--muted); }
.prompt p { padding: 44px 0; border-block: 1.5px solid var(--rule); font-size: 23px; text-align: center; }
.salon .summary { font-size: 23px; }
</style>
