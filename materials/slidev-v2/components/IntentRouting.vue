<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed } from 'vue'

const { $clicks: step } = useSlideContext()

const routes = [
  { id:'V02', intent:'代办', question:'请直接帮我续借这本书。', path:'直接回复 3', steps:3, file:'p30-action.jpg', result:'在检索前结束。说明不能读取个人账户，也不能替读者办理续借。' },
  { id:'V03', intent:'用法', question:'你能帮我做什么？', path:'直接回复 2', steps:3, file:'p30-help.jpg', result:'在检索前结束。说明可查的规则、申请入口及读者需提供的条件。' },
  { id:'V04', intent:'规则', question:'普通图书还没到期，也没人预约，我在哪里续借？', path:'检索 → LLM → 回复', steps:5, file:'p30-rule.jpg', crop:[0,77,357,408], result:'规则分支保留最小问答链，按甲给出入口。' },
]
const current = computed(() => routes[step.value - 1])
</script>

<template>
  <p class="scope">实验四 · 七节点 Chatflow</p>
  <div class="salon">
    <template v-if="!step">
      <LabShot file="p30-graph.png" :width="1120" :crop="[68,69,3324,1062]" alt="问题分类器将输入送入检索分支或两个直接回复出口"/>
      <div class="three">
        <p><b>分类 1</b>　查规则，进入检索</p>
        <p><b>分类 2</b>　问用法，直接说明</p>
        <p><b>分类 3</b>　要代办，说明权限</p>
      </div>
      <p class="summary">在最小版的副本上添加分类器与两条固定回复。每次实际经过的节点以运行记录为准。</p>
    </template>
    <template v-else>
      <p class="lead">{{ current.question }}</p>
      <div class="routes">
        <div>
          <p class="sub">读者输入　→　问题分类器　→　对应出口</p>
          <div v-for="(r,i) in routes" :key="r.id" class="route" :class="{ selected: i === step - 1 }">
            <span>{{ r.id }}</span><b>{{ r.intent }}</b><span>{{ r.path }}</span><b>{{ r.steps }} 步</b>
          </div>
          <p class="decision">{{ current.result }}</p>
          <LabShot v-if="step===3" file="p30-source.jpg" :width="541" alt="V04 引用中的未到期且无人预约条款"/>
        </div>
        <LabShot :file="current.file" :crop="current.crop" :width="step===3 ? 390 : 445" :alt="current.id + ' 的实际执行节点和答复'"/>
      </div>
    </template>
  </div>
</template>

<style scoped>
.three { display:flex; justify-content:space-between; font-size:23px; margin-top:23px; }
.three b { color: var(--blue); }
.salon > .evidence { margin:4px auto; }
.routes { display:grid; grid-template-columns:625px 445px; gap:82px; margin-top:26px; }
.routes .sub { margin:4px 0 19px; }
.route { padding:12px 9px; display:grid; grid-template-columns:80px 90px 1fr 64px; align-items:center; border-top:1.5px solid var(--rule); font-size:23px; }
.selected { color:var(--blue); background:var(--tint); }
.routes > .evidence { justify-self: center; }
.decision { margin:26px 0 16px; font-weight:600; }
</style>
