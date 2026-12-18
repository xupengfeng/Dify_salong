<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const chain = [
  ['用户输入','接收读者原问'], ['知识检索','取回 B 库的片段'],
  ['回答 LLM','依照适用条款生成'], ['直接回复','返回文本与引用'],
]
</script>

<template>
  <p class="scope">实验三 · V01 本机预览</p>
  <div class="salon">
    <p class="lead">普通图书还没到期，也没人预约，我在哪里续借？</p>
    <template v-if="!step">
      <LabShot class="canvas" file="p29-graph.png" :width="1152" :crop="[58,55,2368,294]" alt="从空白搭建的输入、知识检索、LLM 和直接回复四个节点"/>
      <div class="ports">
        <div v-for="([name, role]) in chain" :key="name"><b>{{ name }}</b><p>{{ role }}</p></div>
      </div>
      <p class="summary">工作室新建空白 Chatflow，检索只绑定 B 库。回答模型需要同时收到原问和条款。</p>
    </template>
    <div v-else-if="step===1" class="bindings">
      <LabShot file="p29-query.jpg" :width="413" alt="V01 用户问题与检索节点实际输入 query 逐字一致"/>
      <div>
        <p class="term">同一个问题，两处使用</p>
        <dl class="lab-list">
          <div><dt>检索输入</dt><dd><em class="code">sys.query</em> 直接作为检索句。</dd></div>
          <div><dt>回答模型</dt><dd>保留用户原问，系统消息引用绑定到<br><b class="code">知识检索.result</b> 的上下文。</dd></div>
          <div><dt>直接回复</dt><dd>读取 <b class="code">LLM.text</b>。应用开启引用和归属。</dd></div>
        </dl>
      </div>
    </div>
    <div v-else class="validation">
      <div>
        <p class="sub">同次回答 · 办理方式与出处</p>
        <LabShot file="p29-run.jpg" :width="497" :crop="[0,275,371,277]" alt="V01 返回申请续借的操作入口，注明第一节表一第 2 行"/>
      </div>
      <div>
        <p class="sub">展开引用 · B 库片段 #3</p>
        <LabShot file="p29-clause.jpg" :width="546" alt="V01 展开表一第 2 行，普通图书未到期且无人预约"/>
        <p class="term">甲　未到期且无人预约</p>
        <p>“我的借阅” → <em>“申请续借”</em></p>
        <p class="sub">引用支持申请入口，未读取账户或执行续借。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.canvas { margin:65px 0 22px; }
.ports { display:grid; grid-template-columns:repeat(4,1fr); text-align:center; }
.ports p { font-size:23px; color:var(--muted); margin-top:9px; }
.bindings, .validation { display:grid; align-items:start; margin-top:34px; }
.bindings { grid-template-columns: 440px 1fr; gap:72px; }
.bindings .lab-list { margin-top:18px; gap:16px; }
.validation { grid-template-columns: 512px 1fr; gap:68px; }
.validation .evidence { margin:11px 0 18px; }
.validation p + p { margin-top:8px; }
</style>
