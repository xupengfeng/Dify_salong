<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed } from 'vue'

const { $clicks: step } = useSlideContext()

const cases = [
  [
    'V11', 'B 库 · 阈值关', '甲、乙、第二节', 'ELSE · 7 步',
    '程序非空放行 → 模型核对适用性（V11）',
    'result 非空走 ELSE；回答 LLM 核对普通图书、未到期、无人预约三项条件后，按甲给出入口。',
  ],
  [
    'V12', '原缺项库 · 库内 0.99', '空数组 []', 'IF · 6 步',
    '确定性程序判空 → 仅跳过回答 LLM（V12）',
    '原缺项库库内阈值 0.99 返回 []；IF 走直接回复 4 跳过回答 LLM（前置分类与改写仍已执行）。',
  ],
  [
    'V13', '新缺项库 · 阈值关', '逾期(#2)、标题(#1)', 'ELSE · 7 步',
    '非空但无适用依据 → 模型语义拒套用（V13）',
    '新缺项库关阈值返回逾期条款(0.61297)与标题(0.38615)；程序放行至 ELSE，回答 LLM 识别未到期矛盾而拒答。',
  ],
]
const current = computed(() => cases[step.value])
</script>

<template>
  <p class="scope">实验四 · 十节点 Chatflow</p>
  <div class="salon">
    <p class="lead gate-lead">同一原问检索均成功：<em>确定性判空（IF）</em>决定路径；<em>非空进入 ELSE，由回答模型核对条款适用性</em>。</p>
    <p class="gate-question">同一原问：普通图书还没到期，也没人预约，我在哪里续借？　｜　应用检索节点阈值均关闭</p>
    <div class="gates">
      <div>
        <table class="lab-table">
          <colgroup><col style="width:11%"><col style="width:32%"><col style="width:32%"><col style="width:25%"></colgroup>
          <thead><tr><th>记录</th><th>库与库内阈值</th><th>实际返回</th><th>执行路径</th></tr></thead>
          <tbody>
            <tr v-for="([id, lib, result, path], i) in cases" :key="id" :class="{ current: step === i }">
              <th>{{ id }}</th><td>{{ lib }}</td><td>{{ result }}</td><td>{{ path }}</td>
            </tr>
          </tbody>
        </table>
        <p class="term">{{ current[4] }}</p>
        <p class="gate-detail">{{ current[5] }}</p>
        <p class="gate-boundary">对照边界：三轮改写措辞存在微差且知识库实例不同，本组用于验证程序判空与模型核对分工，不量化阈值独立效应。</p>
      </div>
      <div v-if="step===0">
        <p class="sub">V11　正常召回 · 回答与引用</p>
        <LabShot file="p32-base.jpg" :width="430" :crop="[0,277,358,327]" alt="V11 经过条件分支和 LLM，按表一第 2 行作答"/>
      </div>
      <div v-else-if="step===1">
        <p class="sub">V12　空数组 · 直接回复 4（未调回答 LLM）</p>
        <LabShot file="p32-empty.jpg" :width="374" alt="检索结果为空数组，条件分支后直接回复，未调用回答 LLM"/>
      </div>
      <div v-else>
        <p class="sub">V13　两项候选与模型拒答</p>
        <LabShot file="p32-limit-only.jpg" :width="426" alt="第一项为逾期条款"/>
        <LabShot file="p32-limit-title.jpg" :width="426" alt="第二项为文档标题"/>
        <LabShot file="p32-limit-run.jpg" :width="426" :crop="[0,400,356,180]" alt="回答指出逾期规定不能用于本题"/>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gate-lead { font-size:23.5px !important; }
.gate-question { margin-top:6px; font-size:19px; color:var(--muted); line-height:1.4; }
.gates { display:grid; grid-template-columns:672px 432px; gap:48px; margin-top:14px; }
.gates .lab-table { font-size:20px; }
.gates .lab-table thead th { font-size:18px; padding:9px 6px; }
.gates .lab-table :is(th,td) { padding:11px 6px; }
.gates .term { margin:20px 0 10px; font-size:24px; }
.gate-detail { font-size:22px; line-height:1.45; }
.gate-boundary { margin-top:16px; padding-top:10px; border-top:1.5px solid var(--rule); font-size:18.5px; color:var(--muted); line-height:1.42; }
.gates .sub { margin-bottom:7px; font-size:19px; }
.gates .evidence + .evidence { margin-top:6px; }
</style>
