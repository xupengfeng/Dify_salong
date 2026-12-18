<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const requests = [
  ['查规则', '申请后去哪儿核对日期？', '信息来源', 'L1 借阅指南第二节', '指引查看“借阅记录”'],
  ['查个人记录', '我的书几号到期？', '所需数据与权限', '本人账户的实时记录', '需经授权读取账户'],
  ['代办续借', '请帮我续借这本书。', '所需权限与证据', '业务写权限和用户确认', '需核对办理回执'],
]
</script>

<template>
  <p class="scope">案例 · 图书馆借阅助手</p>
  <div class="salon">
    <p class="lead">面向普通图书续借场景，三类请求对应不同的数据来源与系统权限。</p>
    <div class="scope-map">
      <div v-for="([verb, request, source, access, outcome], i) in requests" :key="verb"
           :class="{ active: step === 0 ? i === 0 : i > 0 }">
        <p class="verb">{{ verb }}</p>
        <p class="request">{{ request }}</p>
        <div class="rule"></div>
        <p class="sub">{{ source }}</p>
        <p class="ability">{{ access }}</p>
        <p class="outcome">{{ outcome }}</p>
      </div>
    </div>
    <p class="summary" v-if="!step">L1 指南第二节给出核对方法；具体到期日取决于个人账户的实时记录。</p>
    <p class="summary" v-else>本课助手仅接入静态借阅指南，覆盖规则解释与入口指引；<em>账户查询与业务代办须另行授权。</em></p>
  </div>
</template>

<style scoped>
.scope-map { display: grid; grid-template-columns: repeat(3, 1fr); gap: 38px; margin-top: 62px; }
.verb { font-size: 34px; font-weight: 700; }
.request { margin-top: 13px; }
.rule { height: 3px; background: var(--rule); margin: 26px 0; }
.active .rule { background: var(--blue); }
.active .verb { color: var(--blue); }
.ability { font-size: 26px; font-weight: 650; margin-top: 9px; }
.outcome { margin-top: 12px; font-size: 23px; color: var(--muted); }
</style>
