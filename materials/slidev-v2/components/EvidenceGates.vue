<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed } from 'vue'

const { $clicks: step } = useSlideContext()

const cases = [
  ['V11', '甲、乙、第二节', 'ELSE · 7 步', 'B 库　按甲给出申请入口', '条件分支发现列表非空，回答模型再核对未到期、无人预约这两个条件。'],
  ['V12', '空数组  []', 'IF · 6 步', '原缺项库　未返回可引用的条款', '课前备好缺项副本，原库阈值为 0.99。判空后直接回复，未调用回答模型。'],
  ['V13', '逾期规定、标题', 'ELSE · 7 步', '新缺项库　有内容，缺少适用依据', '关闭库内阈值。逾期条款不适用于未到期的书，不能直接推荐服务台。'],
]
const current = computed(() => cases[step.value])
</script>

<template>
  <p class="scope">实验四 · 十节点 Chatflow</p>
  <div class="salon">
    <p class="lead">同一原问，检索均成功。<em>列表长度</em>决定执行路径，<em>条款内容</em>决定能否作答。</p>
    <div class="gates">
      <div>
        <table class="lab-table">
          <colgroup><col style="width:24%"><col style="width:42%"><col></colgroup>
          <thead><tr><th>预览记录</th><th>实际返回</th><th>执行路径</th></tr></thead>
          <tbody>
            <tr v-for="([id, result, path], i) in cases" :key="id" :class="{ current: step === i }">
              <th>{{ id }}</th><td>{{ result }}</td><td>{{ path }}</td>
            </tr>
          </tbody>
        </table>
        <p class="term">{{ current[3] }}</p>
        <p>{{ current[4] }}</p>
      </div>
      <div v-if="step===0">
        <p class="sub">V11　正常召回 · 回答与引用</p>
        <LabShot file="p32-base.jpg" :width="444" :crop="[0,277,358,327]" alt="V11 经过条件分支和 LLM，按表一第 2 行作答"/>
      </div>
      <div v-else-if="step===1">
        <p class="sub">V12　空数组 · 直接回复 4</p>
        <LabShot file="p32-empty.jpg" :width="390" alt="检索结果为空数组，条件分支后直接回复，未调用回答 LLM"/>
      </div>
      <div v-else>
        <p class="sub">V13　两项候选与回答</p>
        <LabShot file="p32-limit-only.jpg" :width="450" alt="第一项为逾期条款"/>
        <LabShot file="p32-limit-title.jpg" :width="450" alt="第二项为文档标题"/>
        <LabShot file="p32-limit-run.jpg" :width="450" :crop="[0,400,356,180]" alt="回答指出逾期规定不能用于本题"/>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gates { display:grid; grid-template-columns:633px 456px; gap:63px; margin-top:24px; }
.gates .term { margin:36px 0 13px; font-size:26px; }
.gates .sub { margin-bottom:8px; }
.gates .evidence + .evidence { margin-top:6px; }
.gates .lab-table td { padding:16px 9px; }
</style>
