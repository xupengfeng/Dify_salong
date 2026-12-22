<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const rows = [
  ['语料与分段', 'A、A′、B 三库对照', '历史实测', '写明“同上”指代的书种。', '单段能读出书种、条件和出处。'],
  ['输入与提示词', '新会话与多轮追问', '已复测', '同时调整两处提示词，要求缺少条件时先追问。', '新会话不猜读者的意图，追问时只更新预约状态。'],
  ['检索排序', '适用条款排在第 2 位', '待执行', '每对问题只改变预约状态。', '检查目标条款是否进入前 K 项，回答是否随条件改变。'],
  ['知识覆盖', '知识库缺少适用条款', '待执行', '先检查依据不足时能否稳定拒答，再补入缺失条款。', '用原问题和边界题重测，逐条核对引用与结论。'],
]
</script>

<template>
  <div class="salon">
    <p class="lead">沿着数据流找到最早出错的环节，修正后用同一道题复测。</p>
    <div class="review">
      <div class="head"><span>排查对象</span><span>验证状态</span><span>如何改进</span><span>复测时看什么</span></div>
      <div v-for="([layer, exp, status, fix, verify], i) in rows" :key="layer"
           :class="{ examined: (i < 2) === (step === 0) }">
        <p><b>{{ layer }}</b><br><span class="rev-exp">{{ exp }}</span></p>
        <p><span class="rev-status">{{ status }}</span></p>
        <p>{{ fix }}</p>
        <p>{{ verify }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.review { margin-top:29px; }
.review > div { display:grid; grid-template-columns: 235px 124px 365px 1fr; gap:14px; align-items:center; border-top:1.5px solid var(--rule); min-height:99px; padding:8px 10px; font-size:21px; line-height:1.5; }
.review .head { border:0; min-height:46px; color:var(--muted); font-size:19.5px; padding-bottom:4px; }
.review .examined .rev-status { color:var(--blue); }
.review > div:last-child { border-bottom:1.5px solid var(--rule); }
.review p { text-wrap:balance; }
.rev-exp { font-size:19px; color:var(--muted); }
.rev-status { font-size:21px; font-weight:650; color:var(--muted); }
</style>
