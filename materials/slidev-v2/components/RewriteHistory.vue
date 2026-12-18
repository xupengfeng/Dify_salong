<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const texts = [
  ['V05','首次 · 新会话','图书被预约后预约状态如何查询？'],
  ['V08','修订后 · 新会话','指南对被预约状态有何规定？'],
  ['V10','修订后 · 接在 V09 原题之后','普通图书尚未到期但已被预约时，续借应如何办理？'],
]
const images = ['p31-new.jpg', 'p31-new2.jpg', 'p31-history2.jpg', 'p31-pair2.jpg']
const findings = [
  '首次改写擅自增加“如何查询”的任务。执行成功，业务验收未通过。',
  '同时收紧改写和回答提示，复测不再增添任务。不能单独归因于其中一句。',
  'V09 提供普通图书、未到期和续借意图。V10 只更新预约状态。',
  '乙排在第二位，回答仍按乙说明无法续借。判断依据是预约条件与原文一致。',
]
</script>

<template>
  <p class="scope">实验四 · 八节点 Chatflow</p>
  <div class="salon">
    <p class="lead">同一句追问　“那被预约了呢？”</p>
    <div class="rewrite">
      <div>
        <p class="sub">知识检索读取 <b class="code">查询改写.text</b>，回答端同时保留原问与条款。</p>
        <div v-for="([id, label, query], i) in texts.slice(0, Math.min(step+1,3))" :key="id" class="query-row">
          <p class="sub">{{ id }}　{{ label }}</p>
          <p :class="{ focus: i === step }">{{ query }}</p>
        </div>
        <p v-if="step===3" class="rank">甲　0.77527　　 <em>乙　0.69046</em>　　第二节　0.56704</p>
      </div>
      <LabShot :file="images[step]" :width="step===3 ? 392 : 375" :crop="step===3 ? [0,346,358,253] : undefined"
               :alt="step===3 ? 'V10 答复无法续借，按原到期日归还' : texts[step][0] + ' 实际检索输入'"/>
    </div>
    <p class="summary">{{ findings[step] }}</p>
  </div>
</template>

<style scoped>
.rewrite { display:grid; grid-template-columns:699px 396px; gap:57px; align-items:start; margin-top:20px; }
.rewrite > .evidence { margin:0 auto; }
.rewrite .code { font-size:20px; }
.query-row { border-top:1.5px solid var(--rule); margin-top:17px; padding-top:11px; }
.query-row .sub { margin-bottom:4px; }
.rank { margin-top:21px; font:600 22px var(--digits); }
</style>
