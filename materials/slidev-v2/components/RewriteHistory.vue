<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const texts = [
  ['V05','首次 · 新会话 S05','图书被预约后预约状态如何查询？'],
  ['V08','修订后 · 新会话 S07','指南对被预约状态有何规定？'],
  ['V10','修订后 · 同会话 S08（接 V09 原题后）','普通图书尚未到期但已被预约时，续借应如何办理？'],
]
const images = ['p31-new.jpg', 'p31-new2.jpg', 'p31-history2.jpg', 'p31-pair2.jpg']
const findings = [
  'V05 首次改写擅自新增“如何查询”任务：流程执行完成，但业务验收未通过。',
  '同步收紧两处提示后，V08 仅追问缺失条件；因两处同步调整，贡献不作单变量拆分。',
  '同会话 S08 中，V09 确立书种、未到期与续借意图，V10 仅覆盖更新预约状态。',
  '查询改写准确性与条款排序适用性分属不同维度：V10 中乙排第 2，回答仍依预约条件采用乙。',
]
</script>

<template>
  <p class="scope">实验四 · 八节点 Chatflow</p>
  <div class="salon">
    <p class="lead">同一句追问　“那被预约了呢？”</p>
    <div class="rewrite">
      <div>
        <p class="sub">知识检索改读 <b class="code">查询改写.text</b>；回答端同时保留原问、改写句与检索片段。</p>
        <div class="query-row">
          <p class="sub">{{ texts[0][0] }}　{{ texts[0][1] }}</p>
          <p :class="{ focus: step === 0 }">{{ texts[0][2] }}</p>
        </div>

        <div v-if="step >= 1" class="prompt-rules">
          <p class="prompt-rules-title">复测前两处提示收紧要点（据实验记录归纳，非原始完整 Prompt；同步修改不单归因）</p>
          <p class="prompt-rule-row"><b>查询改写端</b>　只有状态而无具体目标时，只查询指南对该状态的规定，不新增业务动作。</p>
          <p class="prompt-rule-row"><b>回答模型端</b>　办理条件不全时只追问缺失项，不提前作答或举例。</p>
        </div>

        <div v-for="([id, label, query], i) in texts.slice(1, Math.min(step + 1, 3))" :key="id" class="query-row">
          <p class="sub">{{ id }}　{{ label }}</p>
          <p :class="{ focus: i + 1 === step }">{{ query }}</p>
        </div>
      </div>
      <div class="rewrite-right">
        <LabShot :file="images[step]" :width="step===3 ? 388 : 368" :crop="step===3 ? [0,346,358,253] : undefined"
                 :alt="step===3 ? 'V10 答复无法续借，按原到期日归还' : texts[step][0] + ' 实际检索输入'"/>
        <div v-if="step===3" class="score-block">
          <p class="score-source">V10 应用检索节点返回 · B 库混合加权检索分<br>（语义 0.7 / 关键词 0.3，非 P18 教学分 / P28 重排分）</p>
          <p class="rank">甲 0.77527　<em>乙 0.69046（第 2 位）</em><br>第二节 0.56704</p>
        </div>
      </div>
    </div>
    <p class="summary">{{ findings[step] }}</p>
  </div>
</template>

<style scoped>
.rewrite { display:grid; grid-template-columns:716px 392px; gap:44px; align-items:start; margin-top:12px; }
.rewrite-right { display:flex; flex-direction:column; align-items:flex-start; }
.rewrite-right .evidence { margin:0 auto; }
.rewrite .code { font-size:19px; }
.rewrite .sub { font-size:19px; line-height:1.38; }
.query-row { border-top:1.5px solid var(--rule); margin-top:10px; padding-top:8px; font-size:22px; line-height:1.36; }
.query-row .sub { margin-bottom:2px; font-size:18px; }
.prompt-rules { margin-top:10px; padding:8px 12px; border-left:3px solid var(--blue); background:var(--tint); }
.prompt-rules-title { font-size:16.5px; color:var(--muted); font-weight:600; margin-bottom:4px; line-height:1.32; }
.prompt-rule-row { font-size:17px; line-height:1.38; margin-top:3px; }
.score-block { width:100%; margin-top:12px; padding-top:9px; border-top:1.5px solid var(--rule); }
.score-source { font-size:15.5px; color:var(--muted); line-height:1.38; }
.rank { margin-top:5px; font:600 19.5px/1.45 var(--digits); }
</style>
