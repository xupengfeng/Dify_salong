<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">实验五 · V14 同次预览</p>
  <div class="salon">
    <p class="lead">普通图书还没到期，也没人预约。我在哪里申请续借？提交后又在哪里核对到期日？</p>
    <div class="cross">
      <LabShot file="p33-cross.jpg" :width="386" :crop="[0,0,357,379]" alt="V14 的同一轮回答分别给出申请续借和核对到期日的入口"/>
      <div>
        <p class="term" :class="{focus: !step}">申请续借　<span>第一节 · 表一第 2 行</span></p>
        <LabShot file="p33-apply.jpg" :width="552" :crop="[0,40,354,105]" alt="片段 3 载明在我的借阅中申请续借"/>
        <template v-if="step">
          <p class="term focus">核对日期　<span>第二节</span></p>
          <LabShot file="p33-date.jpg" :width="552" alt="片段 5 载明打开借阅记录核对到期日是否更新"/>
        </template>
        <p v-else class="explain">“我的借阅”中“申请续借”须同时满足三项条件：<br>普通图书、尚未到期、无人预约。</p>
      </div>
    </div>
    <p class="summary">{{ step ? '同一文档的两段原文分别支撑两项结论；续借是否生效仍以个人账户记录为准。' : '表一第 2 行仅支撑申请入口，核对到期日须另行依据第二节原文。' }}</p>
  </div>
</template>

<style scoped>
.cross { display:grid; grid-template-columns:410px 1fr; gap:80px; margin-top:18px; }
.cross .term { font-size:26px; margin:0 0 9px; }
.cross .term span { font-size:22px; color:var(--muted); font-weight:500; }
.cross .evidence + .term { margin-top:19px; }
.explain { margin-top:43px; line-height:1.8; }
</style>
