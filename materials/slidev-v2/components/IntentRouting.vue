<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed } from 'vue'

const { $clicks: step } = useSlideContext()

const routes = [
  { id:'V02', intent:'代办', question:'请直接帮我续借这本书。', path:'直接回复 3', steps:3, file:'p30-action.jpg', result:'分类器调用模型后走短出口，省去检索与回答 LLM；说明无权查账户或代办。' },
  { id:'V03', intent:'用法', question:'你能帮我做什么？', path:'直接回复 2', steps:3, file:'p30-help.jpg', result:'分类器调用模型后走短出口，省去检索与回答 LLM；说明可查范围与所需条件。' },
  { id:'V04', intent:'规则', question:'普通图书还没到期，也没人预约，我在哪里续借？', path:'检索 → LLM → 回复', steps:5, file:'p30-rule.jpg', crop:[0,77,357,408], result:'规则分支走完整问答链（5 步），按表一第 2 行给出入口。' },
]
const current = computed(() => routes[step.value - 1])
</script>

<template>
  <p class="scope">实验四 · 七节点 Chatflow</p>
  <div class="salon">
    <template v-if="!step">
      <LabShot file="p30-graph.png" :width="1060" :crop="[68,69,3324,1062]" alt="问题分类器将输入送入检索分支或两个直接回复出口"/>
      <div class="three">
        <p><b>分类 1 · 查规则</b><br>进入检索 → 回答 LLM（5 步）</p>
        <p><b>分类 2 · 问用法</b><br>直接回复 2（3 步，省检索与回答 LLM）</p>
        <p><b>分类 3 · 要代办</b><br>直接回复 3（3 步，省检索与回答 LLM）</p>
      </div>
      <p class="summary">问题分类器<em>本身调用模型</em>，短分支省去检索与回答 LLM；画布绿标跨次累计，单次路径以记录为准。</p>
    </template>
    <template v-else>
      <p class="lead">{{ current.question }}</p>
      <div class="routes">
        <div>
          <p class="sub">读者输入　→　问题分类器（调用模型）　→　对应互斥出口</p>
          <div v-for="(r,i) in routes" :key="r.id" class="route" :class="{ selected: i === step - 1 }">
            <span>{{ r.id }}</span><b>{{ r.intent }}</b><span>{{ r.path }}</span><b>{{ r.steps }} 步</b>
          </div>
          <p class="decision">{{ current.result }}</p>
          <p v-if="step < 3" class="route-boundary">边界说明：分类器仅决定流程出口，<em>不构成业务权限校验</em>；实际操作权限须由服务端核验。</p>
          <template v-else>
            <LabShot file="p30-source.jpg" :width="536" alt="V04 引用中的未到期且无人预约条款"/>
            <p class="sub route-caption">分类器只决定出口、不授业务权限；本轮展开 #3 核对表一第 2 行。</p>
          </template>
        </div>
        <LabShot :file="current.file" :crop="current.crop" :width="step===3 ? 388 : 440" :alt="current.id + ' 的实际执行节点和答复'"/>
      </div>
    </template>
  </div>
</template>

<style scoped>
.three { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; font-size:19px; line-height:1.42; margin-top:16px; }
.three b { color: var(--blue); }
.salon > .evidence { margin:2px auto; }
.routes { display:grid; grid-template-columns:625px 445px; gap:82px; margin-top:22px; }
.routes .sub { margin:4px 0 16px; }
.route { padding:11px 9px; display:grid; grid-template-columns:80px 90px 1fr 64px; align-items:center; border-top:1.5px solid var(--rule); font-size:23px; }
.selected { color:var(--blue); background:var(--tint); }
.routes > .evidence { justify-self: center; }
.decision { margin:20px 0 12px; font-size:23px; font-weight:600; line-height:1.44; }
.route-boundary { margin-top:16px; padding-top:12px; border-top:1.5px solid var(--rule); font-size:20px; color:var(--muted); line-height:1.45; }
.route-caption { margin:8px 0 0 !important; font-size:19px !important; }
</style>
