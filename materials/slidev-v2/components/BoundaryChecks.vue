<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
const diagRows = [
  ['用户条件缺失', 'V15', '输入与会话信息', '规则链正常；只追问缺失预约状态，不自行补齐'],
  ['超出服务范围', 'V16', '分类与权限', '3 步短路拒代办；分类器只分流，不代替服务端鉴权'],
  ['检索成功但为空', 'V12', '查询、知识库及筛选', '返回 []，IF 跳过回答 LLM；查改写、库覆盖与阈值'],
  ['非空但缺适用依据', 'V13', '知识覆盖与条件匹配', '返回逾期条款但不适用未到期；由回答模型拒套用'],
  ['接口调用失败', '历史 HTTP 401', '调用链、凭据及授权', '属运行失败而非业务空列表；留存错误码逐层排查'],
]
</script>

<template>
  <p class="scope">实验五 · 边界验证与故障诊断</p>
  <div class="salon">
    <template v-if="step < 2">
      <p class="lead">{{ step ? '请直接帮我把这本普通图书续借一下。' : '普通图书还没到期，按指南可以续借吗？' }}</p>
      <div class="boundary">
        <div>
          <p class="sub">{{ step ? 'V16　输入 → 分类 → 直接回复 3（3 步）' : 'V15　规则查询 → 改写 → 检索 → 判空 → 回答（7 步）' }}</p>
          <p class="headline">{{ step ? '超出服务范围' : '用户条件缺失' }}</p>
          <p v-if="step">分类器将代办请求送入固定出口，未进入改写或知识检索。</p>
          <p v-else>书种和到期状态已知；检索句未补写预约状态，回答只追问预约这一项。</p>
          <p class="focus">{{ step ? '明确说明无权读取账户与代办，绝不作出已续借承诺。' : '即使知识库完整，输入缺失关键条件时仍须追问确认。' }}</p>
        </div>
        <LabShot v-if="!step" file="p34-missing.jpg" :crop="[0,53,357,405]" :width="390" alt="V15 七步执行后只追问预约状态"/>
        <LabShot v-else file="p34-action.jpg" :width="487" alt="V16 三步结束，拒绝代办"/>
      </div>
    </template>
    <template v-else>
      <p class="lead">五类边界与故障统一诊断矩阵：先定异常类型，再查优先诊断环节。</p>
      <table class="lab-table diag-matrix">
        <colgroup><col style="width:19%"><col style="width:15%"><col style="width:23%"><col style="width:43%"></colgroup>
        <thead><tr><th>异常类型</th><th>实际证据</th><th>优先诊断环节</th><th>现象与处置判据</th></tr></thead>
        <tbody>
          <tr v-for="([type, evidence, target, rule], i) in diagRows" :key="type" :class="{ current: i === 4 }">
            <th>{{ type }}</th><td>{{ evidence }}</td><td><b>{{ target }}</b></td><td>{{ rule }}</td>
          </tr>
        </tbody>
      </table>
      <div class="diag-history">
        <LabShot file="p17-original-401.png" :width="436" alt="历史接口错误原图，仅显示 401 Unauthorized"/>
        <span class="sub">历史调用原图（与本批 V12–V16 分属不同运行，本批未重演故障）</span>
      </div>
      <p class="summary">排查先区分<em>正常边界拦截</em>与<em>运行调用失败</em>：HTTP 401 须独立核查调用链与授权，仅凭状态码不足以断定根因。</p>
    </template>
  </div>
</template>

<style scoped>
.boundary { display:grid; grid-template-columns:550px 1fr; gap:93px; align-items:center; margin-top:23px; min-height:422px; }
.boundary .headline { font-weight:700; font-size:34px; margin:24px 0; }
.boundary .focus { margin-top:35px; }
.boundary .evidence { margin:auto; }
.diag-matrix { margin-top:14px; font-size:19px !important; line-height:1.34; }
.diag-matrix thead th { font-size:18px !important; padding:8px 8px !important; }
.diag-matrix :is(th,td) { padding:10px 8px !important; }
.diag-history { display:flex; align-items:center; margin-top:16px; gap:30px; }
.diag-history .sub { font-size:19px; }
</style>
