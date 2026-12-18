<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const statements = [
  ['规则说明','“可以在我的借阅中申请续借。”','表一第 2 行写明适用条件和申请入口。','指南支持这项结论。'],
  ['执行承诺','“我已替你续借成功。”','需要业务写权限和续借成功的系统回执。','本课助手未获授权，不能作此承诺。'],
]
</script>

<template>
  <div class="salon">
    <p class="lead">同一位读者，普通图书未到期且无人预约。</p>
    <div class="promises">
      <section v-for="([type,claim,proof,result],i) in statements" :key="type">
        <p class="sub">{{ type }}</p>
        <p class="claim">{{ claim }}</p>
        <p v-if="step" class="proof">{{ proof }}</p>
        <p v-if="step" class="focus">{{ result }}</p>
      </section>
    </div>
    <div class="chain">
      <p><b>Dify 与编排</b>　组织输入、变量和分支，按需调用检索或工具。</p>
      <p><b>模型与上下文</b>　依据实际收到的条件和资料生成答复。</p>
      <p><b>结果验收</b>　规则结论回查原文，执行结果核对业务系统回执。</p>
    </div>
  </div>
</template>

<style scoped>
.promises { display:grid; grid-template-columns:1fr 1fr; gap:52px; margin-top:49px; }
.promises section { border-top:2px solid var(--line); padding-top:18px; }
.claim { font-size:32px; font-weight:700; margin:13px 0 23px; }
.proof, .promises .focus { font-size:23px; margin-top:9px; }
.chain { position:absolute; left:0; right:0; bottom:4px; border-top:1.5px solid var(--rule); padding-top:11px; }
.chain p { margin-top:10px; font-size:24px; }
.chain b { display:inline-block; width:175px; }
</style>
