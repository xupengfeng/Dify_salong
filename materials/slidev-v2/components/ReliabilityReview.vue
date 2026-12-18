<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const rows = [
  ['A 库 · 首位命中', '服务对象仍写“同上”', '清洗时补全指代，保留出处', '单独读出书种与适用条件'],
  ['V05 · 改写偏差', '追问被改成查询预约状态', '限制改写范围，禁止新增任务', '对读 V08 新会话和 V10 追问'],
  ['V10 · 乙排第二', '答复仍按乙说明无法续借', '检查乙是否进入回答模型', '只改变预约条件，核对结论与引用能否同步反转'],
  ['V13 · 资料缺项', '只有逾期规定与标题', '核对知识覆盖范围', '缺依据时停止套用，补齐后重测'],
]
</script>

<template>
  <p class="scope">工程复盘 · 实测记录</p>
  <div class="salon">
    <p class="lead">沿数据流找到第一处偏差，再确定改动范围和复测用例。</p>
    <div class="review">
      <div class="head"><span>观察结果</span><span>优先处理</span><span>复测依据</span></div>
      <div v-for="([where, observation, fix, verify],i) in rows" :key="where"
           :class="{ examined: (i < 2) === (step === 0) }">
        <p><b>{{ where }}</b><br>{{ observation }}</p>
        <p>{{ fix }}</p><p>{{ verify }}</p>
      </div>
    </div>
    <p class="summary">{{ step ? 'V10 的首位与适用条款不同。保留此反例，扩大样本后再评估排序策略。' : '若送检句已经偏离原意，调整下游排序无法消除这处输入偏差。' }}</p>
  </div>
</template>

<style scoped>
.review { margin-top:32px; }
.review > div { display:grid; grid-template-columns: 341px 375px 1fr; gap:20px; align-items:center; border-top:1.5px solid var(--rule); min-height:86px; padding:6px 10px; font-size:23px; }
.review .head { border:0; min-height:41px; color:var(--muted); font-size:21px; }
.review .examined b { color:var(--blue); }
.review .examined { background:var(--tint); }
</style>
