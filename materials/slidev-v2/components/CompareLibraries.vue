<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const libraries = [
  ['A', '原表 · 向量检索', '17-a.jpg', 'Chunk-07', '同上'],
  ['A′', '清洗稿 · 向量检索', 'p17-a-prime.jpg', 'Chunk-03', '普通图书'],
  ['B', '清洗稿 · 混合检索', '17-b.jpg', 'Chunk-03', '普通图书'],
]
</script>

<template>
  <p class="scope">实验二 · 同题召回测试</p>
  <div class="salon">
    <p class="lead">普通图书还没到期，也没人预约，我在哪里续借？</p>
    <div class="hits">
      <div v-for="([name,setup,file,chunk,object],i) in libraries.slice(0,step+2)" :key="file">
        <p class="term">{{ name }} <span>{{ setup }}</span></p>
        <LabShot :file="file" :crop="[427,48,358,152]" :width="364" :alt="name + ' 召回首位，' + object"/>
        <p class="sub">首位　{{ chunk }} · 表一第 2 行</p>
        <p class="hit-object">服务对象　<b :class="{ focus: i > 0 }">{{ object }}</b></p>
      </div>
    </div>
    <p class="summary" v-if="step===0">A 库保留了“同上”，需要回到原表找书种。A′ 库把“普通图书”写回了片段。</p>
    <p class="summary" v-else>三个库都把目标条款排在首位。差异在于片段能否独立引用，本题未观察到名次提升。</p>
  </div>
</template>

<style scoped>
.hits { display:flex; justify-content:space-evenly; gap:30px; margin-top:56px; }
.hits > div { width:364px; }
.hits .term span { margin-left:12px; font-size:23px; font-weight:500; }
.hits .evidence { margin:15px 0 12px; }
.hit-object { margin-top:20px; font-size:25px; }
</style>
