<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const rows = [
  ['语料与分段层', 'A/A′/B 知识片段对照', '历史实测', 'done', '清洗补全“同上”指代并留存节表行出处', '单段可读出书种与条件（A→A′ 同改清洗与分段，不单归因）'],
  ['输入与提示层', 'V05→V08、V09→V10', '后续实验复测', 'retest', '同步收紧改写与回答提示，禁增任务、缺项只追问', '新会话追问不增任务、同会话只更新预约（两处同改不拆分）'],
  ['排序评价层', '扩大排序评价样本', '待执行', 'pending', '保留 V10 乙排第 2 反例，不凭单题换模型，先查上下文', '扩样后单变预约条件，核对 Hit@K 与答复能否同步反转'],
  ['知识覆盖层', '补齐缺项知识后重测', '待执行', 'pending', '先验证 V13 缺依据时稳定拒套用，再补齐缺失条款', '补库后按同一原问与边界题重测，核对引用与结论匹配'],
]
</script>

<template>
  <p class="scope">工程诊断与复测方法</p>
  <div class="salon">
    <p class="lead">沿数据流定位最早失真环节，先修上游再动下游，并按验证状态闭环复测。</p>
    <div class="review">
      <div class="head"><span>定位环节与实验对象</span><span>验证状态</span><span>优先改动方向</span><span>复测判据与边界</span></div>
      <div v-for="([layer, exp, status, tone, fix, verify], i) in rows" :key="layer"
           :class="{ examined: (i < 2) === (step === 0) }">
        <p><b>{{ layer }}</b><br><span class="rev-exp">{{ exp }}</span></p>
        <p><span class="rev-badge" :class="'rev-' + tone">{{ status }}</span></p>
        <p>{{ fix }}</p>
        <p>{{ verify }}</p>
      </div>
    </div>
    <p class="summary" v-if="step === 0">上游语料或检索句失真时，调优下游排序难以消除输入偏差；改动须绑定复测用例，多变量同改不作单归因。</p>
    <p class="summary" v-else>严格区分<em>历史实测</em>、<em>后续实验复测</em>与<em>待执行</em>复测，保持各阶段验证边界清晰。</p>
  </div>
</template>

<style scoped>
.review { margin-top:20px; }
.review > div { display:grid; grid-template-columns: 248px 150px 352px 1fr; gap:16px; align-items:center; border-top:1.5px solid var(--rule); min-height:86px; padding:7px 10px; font-size:19.5px; line-height:1.4; }
.review .head { border:0; min-height:38px; color:var(--muted); font-size:18.5px; padding-bottom:4px; }
.review .examined b { color:var(--blue); }
.review .examined { background:var(--tint); }
.rev-exp { font-size:18px; color:var(--muted); }
.rev-badge { display:inline-block; padding:3px 10px; border-radius:4px; font-size:17px; font-weight:650; white-space:nowrap; border:1.5px solid var(--line); color:var(--ink); background:var(--paper); }
.rev-retest { border-color:var(--blue); color:var(--blue); }
.rev-pending { border-style:dashed; color:var(--muted); }
</style>
