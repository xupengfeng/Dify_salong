<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const configs = ['语义 0.7 / 关键词 0.3', '语义 0.3 / 关键词 0.7', '模型重排']
</script>

<template>
  <p class="scope">实验二 · B 库召回测试</p>
  <div class="salon">
    <p class="lead">普通图书尚未到期但已被预约时，应到哪里续借？</p>
    <div class="ranking">
      <div v-if="!step">
        <p class="sub">混合检索 · 模型重排设置</p>
        <LabShot file="p17-rerank-settings.jpg" :crop="[6,211,625,341]" :width="480" alt="B 库的 bge-reranker-v2-m3、Top K 3、阈值关闭"/>
        <p class="sub">另两组配置分别提高语义权重和关键词权重。</p>
      </div>
      <div v-else>
        <p class="sub">已预约题 · 模型重排后的前两项</p>
        <LabShot file="p17-rerank-reserved.jpg" :crop="[429,52,355,286]" :width="473" alt="第一名未预约，第二名已被预约"/>
      </div>
      <div v-if="step===0" class="facts">
        <h2 class="term">同一知识库，重复测试两道原题</h2>
        <p>无人预约题沿用上一页，目标为甲。<br>本页已预约题的目标为乙。</p>
        <p>每种配置均取前三项，关闭分数阈值。记录目标条款所在的名次。</p>
        <p class="sub">两题还存在措辞差异。六次检索共用两个问题。</p>
      </div>
      <div v-else-if="step===1" class="facts">
        <p class="term">第 1 名　甲 · 无人预约</p>
        <p>与“到哪里续借”相关，但不符合本题的预约状态。</p>
        <p class="term focus">第 2 名　乙 · 已被预约</p>
        <p>符合三项条件。按原到期日归还，无法续借。</p>
      </div>
      <div v-else>
        <table class="lab-table">
          <colgroup><col style="width:49%"><col><col></colgroup>
          <thead><tr><th>排序配置</th><th>已预约 · 乙</th><th>未预约 · 甲</th></tr></thead>
          <tbody><tr v-for="label in configs" :key="label"><th>{{ label }}</th><td class="focus">第 2 名</td><td>第 1 名</td></tr></tbody>
        </table>
        <p class="metrics">每组　Hit@1 = 1/2　　Hit@3 = 2/2</p>
        <p class="sub">命中率只统计适用条款是否进入前 k 名。<br>两题的结果不足以推断总体优劣。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ranking { display:grid; grid-template-columns: 480px 1fr; gap:52px; margin-top:39px; align-items:center; }
.ranking .evidence { margin:12px 0; }
.facts p { margin:24px 0; }
.ranking .lab-table { font-size:23px; }
.ranking .lab-table :is(th,td) { padding:15px 6px; }
.metrics { font: 650 25px var(--digits); margin:32px 0 20px !important; }
</style>
