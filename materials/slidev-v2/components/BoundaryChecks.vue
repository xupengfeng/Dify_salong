<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p34-tip-line-' + useId()
const tipBlue = 'p34-tip-blue-' + useId()

const normalBoundaryRows = [
  ['用户条件缺失', 'V15', '输入与会话信息', '7 步规则链正常；只追问缺失预约状态，不自行补齐'],
  ['超出服务范围', 'V16', '分类与权限', '3 步短路拒代办；分类器仅分流，不代替服务端鉴权'],
  ['检索成功但为空', 'V12', '查询、库及筛选', '返回 []，IF 跳过回答 LLM；仍须排查改写、覆盖与阈值'],
  ['非空但缺适用依据', 'V13', '覆盖与条件匹配', '返回逾期条款不适用未到期；拒套用并排查覆盖与条件'],
]

const v15Steps = ['用户输入', '分类 1', '查询改写', '知识检索', '判空 ELSE', '回答 LLM', '直接回复']
const v16Executed = [
  { name: '用户输入', sub: '✓ 第 1 步执行', x: 80, w: 106 },
  { name: '分类器（分类 3）', sub: '✓ 第 2 步执行', x: 204, w: 146 },
  { name: '直接回复 3', sub: '✓ 第 3 步 · 终止', x: 368, w: 126 },
]
</script>

<template>
  <p class="scope">实验五 · 边界验证与五类诊断矩阵</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="V15 缺条件追问、V16 代办短路与区分正常业务边界拦截和运行调用失败的五类统一诊断矩阵">
    <title>边界测试与五类异常诊断矩阵</title>
    <desc v-if="step === 0">首态聚焦 V15（S13）：原问缺少预约状态，展示 7 步执行链路、未擅自补条件的改写送检句、检索返回 3 段相关规则证据及 p34-missing.jpg 实机只追问原图，不据此证明知识库整体完整。</desc>
    <desc v-else-if="step === 1">第二态聚焦 V16（S14）：原问请求直接代办续借，展示 3 步路径在直接回复 3 处终止，将未执行的改写、检索与回答 LLM 置于独立“本轮未执行区域（互斥分支）”而非后续节点，配 p34-action.jpg 原图并明确分类不代替服务端鉴权。</desc>
    <desc v-else>第三态呈现五类统一诊断矩阵，明确用分组与边框线型将前四类本批成功运行下的正常业务边界拦截与证据不足处理（V15/V16/V12/V13，空与缺项仍须排查）与第五类运行调用失败（隔离的历史 HTTP 401 原图，本批未重演）严格区分，并标明与 P21、P36 的分工。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="9" markerHeight="8" refX="8" refY="4" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L8.5 4L0 7.2Z" fill="#94A3B8"/>
      </marker>
      <marker :id="tipBlue" markerWidth="9" markerHeight="8" refX="8" refY="4" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L8.5 4L0 7.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== STEP 0: V15 MISSING CONDITION -> 7-STEP CLARIFICATION ==================== -->
    <g v-if="step === 0">
      <rect x="64" y="144" width="144" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="136" y="164" text-anchor="middle" class="accent heavy" style="font-size:16px">V15 · 条件缺失</text>
      <text x="220" y="167" class="heavy" style="font-size:23.5px">普通图书还没到期，按指南可以续借吗？</text>
      <text x="1216" y="165" text-anchor="end" class="source" style="font-size:16px">会话 S13 · 十节点递进版</text>

      <!-- Left analysis panel -->
      <rect x="64" y="188" width="714" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="82" y="218" class="heavy" style="font-size:18.5px">实际路径：完整 7 步规则链（非空放行 → 回答模型只追问）</text>

      <!-- 7-step horizontal strip -->
      <g v-for="(s, idx) in v15Steps" :key="s" :transform="`translate(${80 + idx * 98} 236)`">
        <rect x="0" y="0" width="88" height="42" rx="7"
              :fill="idx === 5 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="idx === 5 ? 'var(--blue)' : '#11673E'" :stroke-width="idx === 5 ? 1.6 : 1.3"/>
        <text x="44" y="27" text-anchor="middle" :class="idx === 5 ? 'accent heavy' : 'heavy'" style="font-size:14.5px">{{ s }}</text>
        <path v-if="idx < v15Steps.length - 1" d="M88 21H96" class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      </g>

      <!-- Condition inventory -->
      <rect x="80" y="294" width="682" height="110" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.3"/>
      <text x="98" y="321" class="hint heavy" style="font-size:16.5px">三项核心业务条件核查与实测送检句（runs.json 转录）</text>
      <rect x="98" y="334" width="166" height="30" rx="15" fill="#F0FDF4" stroke="#11673E" stroke-width="1.2"/>
      <text x="181" y="355" text-anchor="middle" style="font-size:15.5px; fill:#11673E" class="heavy">✓ 书种：普通图书</text>
      <rect x="278" y="334" width="154" height="30" rx="15" fill="#F0FDF4" stroke="#11673E" stroke-width="1.2"/>
      <text x="355" y="355" text-anchor="middle" style="font-size:15.5px; fill:#11673E" class="heavy">✓ 到期：未到期</text>
      <rect x="446" y="334" width="206" height="30" rx="15" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
      <text x="549" y="355" text-anchor="middle" class="accent heavy" style="font-size:15.5px">？ 预约状态：未提供</text>
      <text x="98" y="392" class="hint" style="font-size:15.5px">
        送检句：<tspan class="heavy">“指南对尚未到期的普通图书续借有何规定？”</tspan>（未补写预约状态）
      </text>

      <!-- Verdict box -->
      <rect x="80" y="418" width="682" height="192" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
      <text x="100" y="452" class="accent heavy" style="font-size:20px">正常业务边界拦截（第 1 类：用户条件缺失）</text>
      <text x="100" y="492" style="font-size:16.5px">
        • V15 检索返回 3 段（含相反条款 #3 甲 / #4 乙及 #5），<tspan class="heavy">与 V12 空数组不同</tspan>。
      </text>
      <text x="100" y="530" style="font-size:16.5px">
        • 甲、乙预约条件相反，模型未凭猜测给入口，仅追问“无人预约还是已被预约”。
      </text>
      <text x="100" y="568" class="heavy" style="font-size:17px">
        • 排查指向：属<tspan class="accent">输入与会话信息</tspan>边界，而非检索失败或系统报错。
      </text>
      <text x="100" y="598" class="source" style="font-size:15px">右侧实机原图证实 7 步流程及最终单句追问答复。</text>

      <!-- Right screenshot panel: p34-missing.jpg -->
      <rect x="794" y="188" width="422" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="812" y="216" class="heavy" style="font-size:17.5px">V15 实机预览（7 步后追问）</text>
      <!-- Crop 357×384 -> 356×383, scale 1.00x -->
      <rect x="826" y="229" width="358" height="385" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="827" y="230" width="356" height="383" viewBox="0 74 357 384" overflow="hidden">
        <image href="/practicum/p34-missing.jpg" width="357" height="522"/>
      </svg>

      <text x="64" y="660" class="heavy" style="font-size:21.5px">
        即使检索已有相关规则证据且 7 步完成，输入缺失关键条件时仍须追问确认，不得替读者猜测。
      </text>
      <text x="64" y="692" class="source" style="font-size:16.5px">
        证据来源：本机 Dify 1.18.0 十节点预览 V15（S13 · p34-missing.jpg 与 runs.json）。
      </text>
    </g>

    <!-- ==================== STEP 1: V16 OUT-OF-SCOPE ACTION -> 3-STEP SHORT CIRCUIT (FIXED PADDING) ==================== -->
    <g v-else-if="step === 1">
      <rect x="64" y="144" width="144" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="136" y="164" text-anchor="middle" class="accent heavy" style="font-size:16px">V16 · 超出范围</text>
      <text x="220" y="167" class="heavy" style="font-size:23.5px">请直接帮我把这本普通图书续借一下。</text>
      <text x="1216" y="165" text-anchor="end" class="source" style="font-size:16px">会话 S14 · 十节点递进版</text>

      <!-- Left analysis panel (widened to 694px for generous inner right padding) -->
      <rect x="64" y="188" width="694" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="80" y="218" class="heavy" style="font-size:18.5px">实际路径：3 步短路结束（未进入改写、检索与回答 LLM）</text>

      <!-- 3-step executed chain ending at 直接回复 3 (NO outgoing arrow) -->
      <g v-for="(s, idx) in v16Executed" :key="s.name">
        <rect :x="s.x" y="234" :width="s.w" height="66" rx="8"
              fill="var(--tint)" stroke="var(--blue)" stroke-width="1.7"/>
        <text :x="s.x + s.w / 2" y="261" text-anchor="middle" class="accent heavy" style="font-size:15.5px">{{ s.name }}</text>
        <text :x="s.x + s.w / 2" y="286" text-anchor="middle" class="heavy" style="font-size:14.5px">{{ s.sub }}</text>
        <path v-if="idx < v16Executed.length - 1"
              :d="`M${s.x + s.w} 267H${v16Executed[idx + 1].x - 3}`"
              class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      </g>

      <!-- Visual separator (no flow arrow from 直接回复 3) + independent unexecuted zone -->
      <line x1="506" y1="234" x2="506" y2="300" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4"/>
      <rect x="518" y="234" width="224" height="66" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/>
      <text x="630" y="260" text-anchor="middle" class="hint heavy" style="font-size:15px">本轮未执行区域（互斥分支）</text>
      <text x="630" y="286" text-anchor="middle" class="source" style="font-size:14.5px">改写 / 知识检索 / 回答 LLM</text>

      <!-- Verdict box (generous left/right padding >= 24px on every bullet) -->
      <rect x="80" y="318" width="662" height="292" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
      <text x="102" y="354" class="accent heavy" style="font-size:20px">正常业务边界拦截（第 2 类：超出服务范围）</text>
      <text x="102" y="396" style="font-size:17px">
        • <tspan class="heavy">明确拒代办：</tspan>直接回复 3 阐明无权读账户或代办续借，绝不承诺已续借。
      </text>
      <text x="102" y="436" style="font-size:16.5px">
        • <tspan class="heavy">无检索字段：</tspan>runs.json 改写/检索/候选均为 <tspan class="p34-mono">null</tspan>（未执行，≠ V12 <tspan class="p34-mono">[]</tspan>）。
      </text>
      <text x="102" y="476" style="font-size:17px">
        • <tspan class="heavy">权限边界：</tspan>用户提出要求 ≠ 系统有操作权限；分类器只承担路由分流。
      </text>
      <rect x="102" y="504" width="618" height="86" rx="8" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="120" y="536" class="accent heavy" style="font-size:17px">工程安全提醒：分类器不能代替服务端鉴权</text>
      <text x="120" y="568" class="hint" style="font-size:16px">
        接入真实写接口时，须由服务端独立校验身份、本人确认与写权限（同 P38）。
      </text>

      <!-- Right screenshot panel: p34-action.jpg -->
      <rect x="774" y="188" width="442" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="792" y="216" class="heavy" style="font-size:17.5px">V16 实机预览（3 步短路拒代办）</text>
      <!-- Full image 357×288 -> 408×329, scale 1.14x -->
      <rect x="790" y="242" width="410" height="331" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="791" y="243" width="408" height="329" viewBox="0 0 357 288" overflow="hidden">
        <image href="/practicum/p34-action.jpg" width="357" height="288"/>
      </svg>
      <text x="995" y="608" text-anchor="middle" class="source" style="font-size:15.5px">
        原始截图只读未改 · 3 步直达直接回复 3
      </text>

      <text x="64" y="660" class="heavy" style="font-size:21.5px">
        代办请求经分类器 3 步短路拒答；用户要求本身不构成系统具备业务操作权限的依据。
      </text>
      <text x="64" y="692" class="source" style="font-size:16.5px">
        证据来源：本机 Dify 1.18.0 十节点预览 V16（S14 · p34-action.jpg 与 runs.json）；与 V15 同属正常业务边界拦截。
      </text>
    </g>

    <!-- ==================== STEP 2: 5-CLASS UNIFIED DIAGNOSTIC MATRIX (ENLARGED TYPOGRAPHY USING RIGHT BREATHING SPACE) ==================== -->
    <g v-else>
      <text x="64" y="166" class="heavy" style="font-size:22.5px">
        五类边界与故障统一诊断矩阵：先区分<tspan class="accent">正常业务边界拦截</tspan>与<tspan style="fill:#B42318">运行调用失败</tspan>
      </text>

      <!-- GROUP A: Normal Business Boundary Interception (4 rows, solid neutral/blue styling — NOT red) -->
      <rect x="64" y="180" width="1152" height="264" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>

      <!-- Left vertical group rail A -->
      <rect x="64" y="180" width="46" height="264" rx="9" fill="var(--tint)" stroke="#66758A" stroke-width="1.4"/>
      <text x="87" y="246" text-anchor="middle" class="accent heavy" style="font-size:16.5px">正</text>
      <text x="87" y="270" text-anchor="middle" class="accent heavy" style="font-size:16.5px">常</text>
      <text x="87" y="294" text-anchor="middle" class="accent heavy" style="font-size:16.5px">业</text>
      <text x="87" y="318" text-anchor="middle" class="accent heavy" style="font-size:16.5px">务</text>
      <text x="87" y="342" text-anchor="middle" class="accent heavy" style="font-size:16.5px">边</text>
      <text x="87" y="366" text-anchor="middle" class="accent heavy" style="font-size:16.5px">界</text>
      <text x="87" y="396" text-anchor="middle" class="source heavy" style="font-size:14.5px">本批</text>

      <!-- Table Header inside Group A -->
      <rect x="118" y="189" width="1086" height="34" rx="5" fill="#F1F5F9"/>
      <text x="130" y="212" class="hint heavy" style="font-size:16.5px">异常 / 边界类型</text>
      <text x="342" y="212" text-anchor="middle" class="hint heavy" style="font-size:16.5px">实测证据</text>
      <text x="424" y="212" class="hint heavy" style="font-size:16.5px">优先诊断环节</text>
      <text x="614" y="212" class="hint heavy" style="font-size:16.5px">现象与处置判据（本批成功运行；空/缺项仍须排查）</text>

      <!-- 4 Business Boundary Rows -->
      <g v-for="([type, ev, target, rule], i) in normalBoundaryRows" :key="type" :transform="`translate(118 ${229 + i * 52})`">
        <rect x="0" y="0" width="1086" height="46" rx="6" :fill="i % 2 === 0 ? '#FFFFFF' : '#F8FAFC'" stroke="#E2E8F0" stroke-width="1.1"/>
        <text x="12" y="30" class="heavy" style="font-size:18px">{{ type }}</text>
        <rect x="184" y="9" width="80" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.1"/>
        <text x="224" y="29" text-anchor="middle" class="accent heavy" style="font-size:16px">{{ ev }}</text>
        <text x="306" y="30" class="heavy" style="font-size:17.5px">{{ target }}</text>
        <text x="496" y="30" class="hint" style="font-size:17.5px">{{ rule }}</text>
      </g>

      <!-- EXPLICIT ISOLATION SEPARATOR -->
      <line x1="64" y1="459" x2="1216" y2="459" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="7 5"/>
      <rect x="358" y="446" width="564" height="26" rx="13" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.1"/>
      <text x="640" y="465" text-anchor="middle" class="hint heavy" style="font-size:15.5px">
        以下为系统/接口运行失败（与上方正常边界及本批 V12–V16 隔离）
      </text>

      <!-- GROUP B: Runtime Invocation Failure (Dashed red-accent container, clearly separated from Group A) -->
      <rect x="64" y="478" width="1152" height="148" rx="10" fill="#FEF2F2" stroke="#B42318" stroke-width="1.7" stroke-dasharray="6 4"/>

      <!-- Left vertical group rail B -->
      <rect x="64" y="478" width="46" height="148" rx="9" fill="#FEE2E2" stroke="#B42318" stroke-width="1.4"/>
      <text x="87" y="510" text-anchor="middle" style="font-size:16.5px; fill:#B42318" class="heavy">运</text>
      <text x="87" y="534" text-anchor="middle" style="font-size:16.5px; fill:#B42318" class="heavy">行</text>
      <text x="87" y="558" text-anchor="middle" style="font-size:16.5px; fill:#B42318" class="heavy">失</text>
      <text x="87" y="582" text-anchor="middle" style="font-size:16.5px; fill:#B42318" class="heavy">败</text>
      <text x="87" y="610" text-anchor="middle" style="font-size:14.5px; fill:#B42318" class="heavy">历史</text>

      <!-- Row 5: HTTP 401 -->
      <rect x="118" y="488" width="1086" height="54" rx="7" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="1.3"/>
      <text x="130" y="522" style="font-size:18px; fill:#B42318" class="heavy">接口调用失败</text>
      <rect x="272" y="501" width="142" height="28" rx="14" fill="#FEF2F2" stroke="#B42318" stroke-width="1.2"/>
      <text x="343" y="521" text-anchor="middle" style="font-size:15.5px; fill:#B42318" class="heavy">历史 HTTP 401</text>
      <text x="424" y="522" class="heavy" style="font-size:17.5px">调用链、凭据与授权</text>
      <text x="614" y="522" style="font-size:17.5px">属运行失败而非业务空列表；留存错误码逐层排查</text>

      <!-- Isolated Historical 401 Native Capture (367×37 -> 380×38, exact aspect) -->
      <rect x="118" y="554" width="394" height="58" rx="7" fill="#FFFFFF" stroke="#B42318" stroke-width="1.2"/>
      <svg x="125" y="564" width="380" height="38" viewBox="0 0 367 37" overflow="hidden">
        <image href="/practicum/p17-original-401.png" width="367" height="37"/>
      </svg>

      <!-- Isolation & Non-Overclaiming Notice -->
      <text x="528" y="578" style="font-size:16.5px; fill:#B42318" class="heavy">
        历史故障原图隔离（p17-original-401.png · 本批 V12–V16 未重演）
      </text>
      <text x="528" y="604" class="hint" style="font-size:16px">
        单凭 HTTP 401 不足以断定密钥、权限或网络的唯一根因，须核查完整调用链。
      </text>

      <!-- Bottom Conclusion & Cross-Slide Division Footer -->
      <text x="64" y="660" class="heavy" style="font-size:21px">
        先判“正常边界拦截”还是“运行调用失败”：HTTP 401 不走判空分支，单凭状态码不断定唯一根因。
      </text>
      <text x="64" y="692" class="source" style="font-size:16.5px">
        定位分工：本页汇整五类实测边界诊断（与 P21 单案错答追踪、P36 跨案例通用排障方法分工不重复）。
      </text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p34-mono { font: 700 16.5px Consolas, var(--sans); }
</style>
