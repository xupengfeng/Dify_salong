<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const libraries = [
  ['A', '原表 · 向量检索', '17-a.jpg', 'Chunk-07', '0.81', '同上', '需回看原表上行找书种'],
  ['A′', '清洗稿 · 向量检索', 'p17-a-prime.jpg', 'Chunk-03', '0.81', '普通图书', '单段完整，可独立引用'],
  ['B', '清洗稿 · 混合检索', '17-b.jpg', 'Chunk-03', '0.73', '普通图书', '单段完整，可独立引用'],
]
</script>

<template>
  <p class="scope">实验二 · 同题召回测试</p>
  <div class="salon">
    <p class="lead">普通图书还没到期，也没人预约，我在哪里续借？</p>
    <div class="hits">
      <div v-for="([name,setup,file,chunk,score,object,note],i) in libraries.slice(0,step+2)" :key="file">
        <p class="term">{{ name }} <span>{{ setup }}</span></p>
        <LabShot :file="file" :crop="[427,48,358,152]" :width="364" :alt="name + ' 召回首位，' + object"/>
        <p class="sub">首位　{{ chunk }} · 表一第 2 行（{{ score }}）</p>
        <p class="hit-object">服务对象　<b :class="{ focus: i > 0 }">{{ object }}</b></p>
        <p class="sub">{{ note }}</p>
      </div>
    </div>
    <p class="compare-boundary" v-if="step===0">实验边界：A → A′ 同时改变了文档清洗与分段边界，不能把差异单独归因于其中一项。</p>
    <p class="compare-boundary" v-else>比较边界：A → A′ 同改清洗与分段，不可拆分归因；向量分（0.81）与混合分（0.73）属不同检索策略，<em>不跨策略横比分数</em>。</p>
    <p class="summary" v-if="step===0">A 与 A′ 首位均命中表一第 2 行；差异在于 A′ 把“普通图书”写回片段，脱离原表仍能读懂。</p>
    <p class="summary" v-else>三个库都把目标条款排在首位，本题未观察到名次提升；实验验证的是片段能否独立引用。</p>
  </div>
</template>

<style scoped>
.hits { display:flex; justify-content:space-evenly; gap:30px; margin-top:24px; }
.hits > div { width:364px; }
.hits .term span { margin-left:12px; font-size:22px; font-weight:500; }
.hits .evidence { margin:12px 0 10px; }
.hit-object { margin-top:12px; font-size:24px; }
.compare-boundary { margin-top:18px; padding-top:12px; border-top:1.5px solid var(--rule); font-size:20px; color:var(--muted); line-height:1.45; }
</style>
