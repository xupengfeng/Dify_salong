<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const chain = [
  ['用户输入','输出 sys.query 原问'], ['知识检索','单库 B · 输出 result'],
  ['回答 LLM','读原问与 Context · 产 text'], ['直接回复','读 LLM.text · 启引用'],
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
      <p class="summary">从空白 Chatflow 独立搭建（未导入历史包）；知识检索仅绑 B 库，回答端须同时收到原问与片段。</p>
    </template>
    <div v-else-if="step===1" class="bindings">
      <div>
        <p class="sub binding-caption">V01 实测：sys.query 与检索输入逐字一致</p>
        <LabShot file="p29-query.jpg" :width="396" alt="V01 用户问题与检索节点实际输入 query 逐字一致"/>
      </div>
      <div>
        <p class="term">两层检索参数与四步变量传递证据</p>
        <dl class="lab-list">
          <div>
            <dt>检索输入与两层参数</dt>
            <dd><em class="code">sys.query</em> 直入检索；B 库内混合 0.7/0.3、<b>库内 Top K = 3</b>；应用节点 <b>Top K = 4</b>；双层分数阈值均关闭。</dd>
          </div>
          <div>
            <dt>回答模型输入（原问 ＋ 片段全文）</dt>
            <dd>保留用户原问，系统提示引用绑定 <b class="code">知识检索.result</b> 的上下文；本轮返回 3 段（#3 0.72865 / #4 0.69210 / #5 0.55621）。</dd>
          </div>
          <div>
            <dt>直接回复与引用归属</dt>
            <dd>读取 <b class="code">LLM.text</b>，并开启应用引用和归属，提供原文回溯入口；实际依据仍须核对。</dd>
          </div>
        </dl>
      </div>
    </div>
    <div v-else class="validation">
      <div>
        <p class="sub">同次回答 · 办理方式与出处</p>
        <LabShot file="p29-run.jpg" :width="488" :crop="[0,275,371,277]" alt="V01 返回申请续借的操作入口，注明第一节表一第 2 行"/>
      </div>
      <div>
        <p class="sub">展开引用 · 库内片段 #3 ↔ 业务出处 表一第 2 行</p>
        <LabShot file="p29-clause.jpg" :width="540" alt="V01 展开表一第 2 行，普通图书未到期且无人预约"/>
        <p class="term">甲　普通图书 · 未到期且无人预约</p>
        <p>“我的借阅” → <em>“申请续借”</em></p>
        <p class="sub">#3 是 B 库分段位置，<em>表一第 2 行</em>才是业务原文出处；本轮仅说明入口，未读取账户或执行续借。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.canvas { margin:60px 0 22px; }
.ports { display:grid; grid-template-columns:repeat(4,1fr); text-align:center; }
.ports p { font-size:21px; color:var(--muted); margin-top:9px; }
.bindings, .validation { display:grid; align-items:start; margin-top:24px; }
.bindings { grid-template-columns: 404px 1fr; gap:58px; }
.binding-caption { margin-bottom: 8px; }
.bindings .lab-list { margin-top:14px; gap:12px; }
.bindings .lab-list dd { font-size:22px; line-height:1.44; }
.bindings .code { font-size:20px; }
.validation { grid-template-columns: 504px 1fr; gap:64px; }
.validation .evidence { margin:10px 0 16px; }
.validation p + p { margin-top:8px; }
</style>
