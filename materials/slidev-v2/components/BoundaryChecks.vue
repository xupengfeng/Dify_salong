<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">实验五 · 边界验证</p>
  <div class="salon">
    <template v-if="step < 2">
      <p class="lead">{{ step ? '请直接帮我把这本普通图书续借一下。' : '普通图书还没到期，按指南可以续借吗？' }}</p>
      <div class="boundary">
        <div>
          <p class="sub">{{ step ? 'V16　输入 → 分类 → 直接回复 3' : 'V15　规则查询 → 检索 → 判空 → 回答' }}</p>
          <p class="headline">{{ step ? '请求超出应用权限' : '缺少预约状态' }}</p>
          <p v-if="step">分类器将代办请求送入固定出口。<br>共 3 步，未进入改写或知识检索。</p>
          <p v-else>书种和到期状态已知。检索句没有补写预约状态，回答只追问这一项。</p>
          <p class="focus">{{ step ? '说明无法读账户和代办，不能声称已续借。' : '资料完整时，仍可能需要读者补充条件。' }}</p>
        </div>
        <LabShot v-if="!step" file="p34-missing.jpg" :crop="[0,53,357,405]" :width="390" alt="V15 七步执行后只追问预约状态"/>
        <LabShot v-else file="p34-action.jpg" :width="487" alt="V16 三步结束，拒绝代办"/>
      </div>
    </template>
    <template v-else>
      <p class="lead">先分辨调用状态，再检查本次返回了哪些内容。</p>
      <table class="lab-table">
        <colgroup><col style="width:22%"><col style="width:34%"><col></colgroup>
        <thead><tr><th>独立记录</th><th>直接证据</th><th>诊断依据</th></tr></thead>
        <tbody>
          <tr><th>V12　空结果</th><td>检索成功，返回 []</td><td>核对查询、库的覆盖范围和筛选设置。</td></tr>
          <tr><th>V13　缺依据</th><td>只有逾期条款和标题</td><td>本题未到期，现有条款不适用。</td></tr>
          <tr><th>历史接口故障</th><td>调用遭拒，HTTP 401</td><td>核对失败节点及授权记录，保留错误。</td></tr>
        </tbody>
      </table>
      <div class="history"><LabShot file="p17-original-401.png" :width="496" alt="历史接口错误原图，仅显示 401 Unauthorized"/><span class="sub">历史调用原图 · 与 V12、V13 分属不同运行</span></div>
      <p class="summary">401 不能按空列表处理。仅凭状态码不能断定密钥或网关的具体问题。</p>
    </template>
  </div>
</template>

<style scoped>
.boundary { display:grid; grid-template-columns:550px 1fr; gap:93px; align-items:center; margin-top:23px; min-height:422px; }
.boundary .headline { font-weight:700; font-size:34px; margin:24px 0; }
.boundary .focus { margin-top:35px; }
.boundary .evidence { margin:auto; }
.lab-table { margin-top:41px; }
.salon .lab-table tbody tr { height:68px; }
.history { display:flex; align-items:center; margin-top:31px; gap:48px; }
</style>
