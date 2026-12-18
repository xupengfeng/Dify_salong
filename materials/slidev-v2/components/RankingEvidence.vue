<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const configs = ['语义 0.7 / 关键词 0.3', '语义 0.3 / 关键词 0.7', '模型重排 (bge-reranker-v2-m3)']
</script>

<template>
  <p class="scope">实验二 · B 库召回测试</p>
  <div class="salon">
    <p class="lead" v-if="step < 2">普通图书尚未到期但已被预约时，应到哪里续借？</p>
    <p class="lead" v-else>同一 B 库，两道原题在三种排序配置下的目标名次与命中率</p>

    <div v-if="step === 2" class="eval-premise">
      <div class="eval-questions">
        <span><b>题 1（甲）</b>普通图书还没到期，也没人预约，我在哪里续借？</span>
        <span><b>题 2（乙）</b>普通图书尚未到期但已被预约时，应到哪里续借？</span>
      </div>
      <p class="eval-cond">固定条件：B 库召回测试 · Top K = 3 · 分数阈值关闭 · <em>样本量 n = 2</em>（两题存在措辞差异；第 3 项均为第二节，非逾期条款丙）</p>
    </div>

    <div class="ranking" :class="{ 'ranking-final': step === 2 }">
      <div v-if="!step">
        <p class="sub">混合检索 · 模型重排设置</p>
        <LabShot file="p17-rerank-settings.jpg" :crop="[6,211,625,341]" :width="480" alt="B 库的 bge-reranker-v2-m3、Top K 3、阈值关闭"/>
        <p class="sub">另两组配置分别提高语义权重（0.7 / 0.3）与关键词权重（0.3 / 0.7）。</p>
      </div>
      <div v-else>
        <p class="sub">已预约题 · 模型重排后的前两项</p>
        <LabShot file="p17-rerank-reserved.jpg" :crop="[429,52,355,286]" :width="step === 2 ? 388 : 473" alt="第一名未预约，第二名已被预约"/>
      </div>

      <div v-if="step===0" class="facts">
        <h2 class="term">同一 B 库，重复测试两道原题（n = 2）</h2>
        <p><b>题 1（目标甲）</b>普通图书还没到期，也没人预约，我在哪里续借？<br><b>题 2（目标乙）</b>普通图书尚未到期但已被预约时，应到哪里续借？</p>
        <p>三种配置统一设 Top K = 3、关闭分数阈值，记录目标条款名次。</p>
        <p class="sub">两题还存在措辞差异；六次检索共用这两道原题。</p>
      </div>
      <div v-else-if="step===1" class="facts">
        <p class="term">第 1 名　甲 · 无人预约</p>
        <p>与“续借入口”语义高度相关，但预约条件与本题相反。</p>
        <p class="term focus">第 2 名　乙 · 已被预约</p>
        <p>满足三项业务条件（按原到期日归还、无法续借）；仅取首位将遗漏乙。</p>
        <p class="sub">本轮第 3 项均为第二节（核对日期），未出现逾期条款丙。</p>
      </div>
      <div v-else class="eval-right">
        <table class="lab-table">
          <colgroup><col style="width:54%"><col style="width:23%"><col style="width:23%"></colgroup>
          <thead><tr><th>排序配置</th><th>已预约 · 乙</th><th>未预约 · 甲</th></tr></thead>
          <tbody><tr v-for="label in configs" :key="label"><th>{{ label }}</th><td class="focus">第 2 名</td><td>第 1 名</td></tr></tbody>
        </table>
        <p class="metrics">每组（n = 2）　Hit@1 = 1/2　　Hit@3 = 2/2</p>
        <p class="eval-notes"><em>Hit@1 / Hit@3 度量目标条款进入候选范围的覆盖率</em>，与最终回答正确率分属不同指标。</p>
        <p class="eval-notes">样本量仅为 2，仅反映本组对照结果；截取首位不等同重设 K = 1 重跑。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.eval-premise { margin-top: 10px; padding: 9px 14px; border-top: 1.5px solid var(--line); border-bottom: 1.5px solid var(--rule); background: var(--tint); }
.eval-questions { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 17.5px; line-height: 1.38; }
.eval-cond { margin-top: 5px; font-size: 18px; color: var(--muted); line-height: 1.38; }
.ranking { display:grid; grid-template-columns: 480px 1fr; gap:52px; margin-top:34px; align-items:center; }
.ranking.ranking-final { grid-template-columns: 396px 1fr; gap:44px; margin-top:16px; align-items:start; }
.ranking .evidence { margin:10px 0; }
.facts p { margin:20px 0; font-size:23px; line-height:1.45; }
.ranking .lab-table { font-size:21px; }
.ranking .lab-table :is(th,td) { padding:11px 6px; }
.metrics { font: 650 24px var(--digits); margin:18px 0 12px !important; }
.eval-notes { font-size:19px; color:var(--muted); line-height:1.44; margin-top:6px; }
</style>
