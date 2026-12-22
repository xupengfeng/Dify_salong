<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const requests = [
  ['查规则', '申请后去哪儿核对日期？', '信息来源', 'L1 借阅指南第二节', '指引读者查看“借阅记录”'],
  ['查个人记录', '我的书几号到期？', '所需数据', '本人账户的实时记录', '需取得账户读取授权'],
  ['代办续借', '请帮我续借这本书。', '所需权限', '业务写权限和本人确认', '办理后还需核对系统回执'],
]
</script>

<template>
  <div class="salon">
    <p class="lead">本课助手只接入静态借阅指南，能解释续借规则、指引办理入口。</p>
    <div class="scope-map">
      <div v-for="([verb, request, source, access, outcome], i) in requests" :key="verb"
           :class="{ active: i === 0 }">
        <div class="scope-symbol" aria-hidden="true">
          <span v-if="i === 0" class="i-ph-books-duotone"></span>
          <span v-else-if="i === 1" class="i-ph-identification-card-duotone"></span>
          <span v-else class="i-ph-signature-duotone"></span>
        </div>
        <p class="verb">{{ verb }}</p>
        <p class="request"><DialogueAvatar speaker="user" :size="38"/>{{ request }}</p>
        <div class="rule"></div>
        <template v-if="i !== 2 || step">
          <p class="sub">{{ source }}</p>
          <p class="ability">{{ access }}</p>
          <p class="outcome">{{ outcome }}</p>
        </template>
        <p v-else class="ability">还需要哪些权限？</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scope-map { display: grid; grid-template-columns: repeat(3, 1fr); gap: 38px; margin-top: 40px; }
.scope-symbol { display: flex; height: 86px; color: var(--muted); font-size: 70px; }
.active .scope-symbol { color: var(--blue); }
.verb { font-size: 34px; font-weight: 700; }
.request { display: flex; align-items: center; gap: 9px; margin-top: 13px; }
.rule { height: 3px; background: var(--rule); margin: 26px 0; }
.active .rule { background: var(--blue); }
.active .verb { color: var(--blue); }
.ability { font-size: 26px; font-weight: 650; margin-top: 9px; }
.outcome { margin-top: 12px; font-size: 23px; color: var(--muted); }
</style>
