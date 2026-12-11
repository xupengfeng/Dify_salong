---
theme: default
info: false
colorSchema: light
presenter: true
download: false
mdc: false
monaco: false
record: false
drawings:
  enabled: false
fonts:
  provider: none
favicon: /salon.svg
htmlAttrs:
  lang: zh-CN
layout: salon
title: "认识 Dify"
coverLines: ["认识 Dify", "从平台到智能工作流"]
page: 1
section: 认识 Dify 平台
mode: cover
---

<!--
**2 分钟 · 讲者演示**

开场说明课程结构（100 分钟）：先从 token、提示词、向量和 RAG 入手，认识 Dify 平台能力与编排方式，再动手搭建一个可溯源的图书馆借阅问答 Chatflow，最后通过排障与场景迁移巩固边界判断。
-->

---
layout: salon
title: "谁设计应用，谁使用它？"
page: 2
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page"><p class="intro-line">开发者把处理步骤保存在工作室，读者从发布网页提问。</p>
<img class="lesson-diagram" src="/salon/diagrams/roles.svg" alt="开发者发布编排，用户从网页提问并核对原文">
<div class="reading"><b>同一套规则</b><span>明天换一份会议记录，只需替换输入。要增加输出字段，则回到工作室修改应用。</span></div></div>

<!--
**3 分钟 · 讲者演示**

请组员区分三种东西：模型是根据输入生成输出的计算服务，工作流是开发者安排的执行顺序，应用则提供可访问的入口并处理一次实际请求。

先指左侧的两个人，再沿各自的路径读图。请听众判断：明天会议多了一位负责人，是修改输入还是修改应用？若需求变成输出负责人和截止日，应修改提示词或字段定义，再发布版本。

构图参照：R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。）；R06 Git for Scientists，The concept drawings，Drawing 1、2（区分角色、状态快照与反馈方向。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "Dify 把模型调用编排成可运行的应用"
page: 3
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/stack.svg" alt="三层架构：应用、编排、按需调用的能力">
<div class="reading"><b>读图方法</b><span>从上往下找调用关系。借阅助手用模型和知识库；会议室空闲查询还需要接入日历。</span></div></div>

<!--
**3 分钟 · 讲者演示**

LLM 是大语言模型。它可以生成文本、提取字段或分类意图；应用还要决定输入从哪里来、何时查资料、把结果发给谁。底层三种能力由编排按需调用。图中工具是平台能力，借阅实验没有连接个人账户。

构图参照：R01 AWS SMB304，PDF 第 8 页，分层架构（层级排列，应用调用编排，编排按需调用能力。）；R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "在工作区分别找到应用、资料和模型"
page: 4
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page">
<div class="lab-cols wide-left"><div>
<ExhibitImage stem="p04-studio" caption="本机工作室 · 已建应用和 DSL 复现副本" /></div><div><h3 class="subhead">进入本机工作区</h3><div class="fact-row"><strong>工作室</strong><span>打开 P07 工作流或完整借阅 Chatflow。</span></div><div class="fact-row"><strong>知识库</strong><span>查看文档分段、索引状态与召回测试。</span></div><div class="fact-row"><strong>集成</strong><span>管理员在模型供应商中配置模型与凭据。</span></div></div></div></div>

<!--
**2 分钟 · 讲者演示**

演示本机三个入口。让组员先找到课堂应用和知识库；模型配置由管理员准备。模型凭据只在本机表单填写。遇到成员看不到配置入口，先核对工作区与角色。
-->

---
layout: salon
title: "Workflow 与 Chatflow 的适用场景"
page: 5
section: 认识 Dify 平台
mode: stage
---

<AppSelectorCompare />

<!--
**3 分钟 · 讲者演示**

**课堂提问**
1. 先给任务“每周将会议记录整理成摘要并列出待办”，请听众判断该任务是否需要持续对话，应选 Workflow 还是 Chatflow。
2. 再追加条件“用户会接着追问上次提到的那一项”，请听众重新选型并说明原因。

**讲解与核对要点**
- 先指向顶部官方应用选择器小图的蓝框 ①②，帮助听众在工作室创建面板中定位入口；再对照中部左右局部图说明适用任务与示例。
- 强调 Chatflow 提供多轮对话入口，但下游节点实际能读取哪些历史消息仍需按节点配置（如记忆/会话变量），并非默认全部可见。
- 若听众追问面板下方其他基础类型，可简述：简单单轮或基础对话用 Chatbot，表单生成内容用文本生成，需要模型自主选择工具时用 Agent。

**素材与核对指引**
- 本页复用本地官方素材 `official/app-type-selector.png` 生成顶部完整小图与中部真实局部图；课前可在课堂目标环境 Dify 1.18.0 创建面板核对卡片排布与英文/中文文案是否一致。
-->

---
layout: salon
title: "模型分别负责生成、向量化和重排"
page: 6
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page">
<div class="lab-cols wide-left"><div>
<ExhibitImage stem="06" caption="本机模型供应商 · OpenAI-API-compatible 0.0.87" /></div><div><div class="fact-row"><strong>deepseek-flash</strong><span>LLM 按提示词提取待办、分类问题或生成回答。</span></div><div class="fact-row"><strong>BAAI/bge-m3</strong><span>Embedding 把文本编码为向量，便于比较问题与片段的语义相似度。</span></div><div class="fact-row"><strong>bge-reranker-v2-m3</strong><span>Rerank 对“问题＋候选片段”逐对打分，调整候选次序。</span></div></div></div>
<div class="reading"><b>接入位置</b><span>在供应商中启用模型，再分别绑定到 LLM 节点、知识库索引和召回测试。</span></div></div>

<!--
**3 分钟 · 讲者演示**

说明三次调用各解决什么问题。文本生成按 token 逐步输出，向量模型返回数字表示，重排模型为候选打分。deepseek-v4-pro 在列表中可见，本轮实操以 flash 为主。模型出现在列表仅说明配置存在，成功调用见后面的实际结果。
-->

---
layout: salon
title: "从一段会议记录提取两项待办"
page: 7
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">输入会议记录</h3><blockquote class="question">小林周五前整理借阅指南。小周检查投影，时间还没定。签到环节仍在讨论。</blockquote>
<p class="observation">系统提示词要求提取已决定的事项，并保留缺失字段。</p></div><div><h3 class="subhead">实际输出</h3>
<table class="data-table"><thead><tr><th>事项</th><th>负责人</th><th>截止</th></tr></thead><tbody><tr><td>整理借阅指南</td><td>小林</td><td>周五前</td></tr><tr><td>检查投影设备</td><td>小周</td><td>未明确</td></tr></tbody></table>
<p class="observation">讨论中的签到环节没有进入清单。</p></div></div>
<ExhibitImage stem="p07-canvas" caption="P07 本机 Workflow · 用户输入、LLM、输出" />
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p07-meeting-notes" label="完整原输入" /><ExhibitLink stem="p07-run-result" label="原始输出" /></nav></div>

<!--
**4 分钟 · 讲者演示**

左栏是原输入的课堂缩写。打开完整原输入或实际输出，比较“周五前”和“未明确”。变量 meeting_notes 是本次用户提供的文本，最终字段 todos 接收 LLM.text。本次复现 3 步、1.512 秒、412 tokens，仅代表这一轮。

构图参照：R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。）；R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "提示词和上下文怎样进入 LLM"
page: 8
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/generation.svg" alt="输入 token 与系统指令共同影响逐步生成的文本">
<div class="lab-cols "><div><div class="fact-row"><strong>System</strong><span>约定角色、字段与缺项处理，例如“截止时间未知就填未明确”。</span></div></div><div><div class="fact-row"><strong>User</strong><span>用变量选择器插入 meeting_notes；下一节点取 LLM.text。</span></div></div></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p08-prompt" label="本机提示词配置" /><ExhibitLink stem="p07-run-result" label="查看本次输出" /></nav></div>

<!--
**3 分钟 · 讲者演示**

可让听众代读一轮：System 写“每项列事项、负责人和截止时间，未说明填未明确”；User 绑定 meeting_notes；输出节点 todos 绑定 LLM.text。让大家猜未给截止日期时模型会写什么，再看原始输出。

把 token 解释为模型处理文本的单位，中文字符与 token 没有固定的一一对应关系。上下文窗口有容量限制，系统指令、本轮输入、历史和检索资料共同占用空间。模型基于上下文预测接下来的 token，可以生成流畅但缺少依据的内容。请学员通过变量选择器绑定输入，而非输入一串变量名。

构图参照：R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "RAG 在回答前把原文送进上下文"
page: 9
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/rag.svg" alt="指南入库生成索引，在线检索后把问题和原文交给 LLM">
<div class="reading"><b>检索增强生成（RAG）</b><span>更新指南后重新索引，问答就能引用新版条款。回答时应同时核对条件、出处和办理方式。</span></div></div>

<!--
**4 分钟 · 讲者演示**

先读离线入库：分段产生可独立取用的 chunk，保存原文与位置并构建向量或词项索引。再读在线路径：用问题检索，取回候选原文；生成模型同时看到问题和片段。向量负责寻找相近内容，模型权重在这次入库过程中没有训练更新。

构图参照：R03 AWS AIM341-S，PDF 第 22 页，Standard RAG（分开离线入库与在线请求，标明原问题和上下文汇合。）；R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "模型、知识库与工具的分工"
page: 10
section: 认识 Dify 平台
mode: stage
---

<CompareCards
  :cards="[
    {
      num: 1,
      title: '模型（LLM）',
      tag: '文本处理',
      rows: [
        { label: '典型任务', value: '整理会议记录、抽取待办清单' },
        { label: '所需能力', value: '按提示词理解、归类与生成文本' },
        { label: '数据来源', value: '本次提交的输入文本' },
      ],
    },
    {
      num: 2,
      title: '知识库检索',
      tag: '制度检索',
      accent: true,
      rows: [
        { label: '典型任务', value: '查询差旅报销或借阅指南规定' },
        { label: '所需能力', value: '知识检索召回原文并据此生成回答' },
        { label: '数据来源', value: '知识库中保存的静态制度文件' },
      ],
    },
    {
      num: 3,
      title: '工具（Tools）',
      tag: '实时接口',
      rows: [
        { label: '典型任务', value: '查询会议室当前占用情况' },
        { label: '所需能力', value: '调用已授权的日历工具或业务接口' },
        { label: '数据来源', value: '外部日历系统中的实时记录' },
      ],
    },
  ]"
  summary-label="组合原则"
  summary-text="先问“答案存在哪里”，再决定只用模型、接入知识库，还是连接具备权限的外部工具。"
/>

<!--
**4 分钟 · 讲者演示**

**课堂提问**
1. 对于这三项任务，答案分别存在哪里？
2. 如果把上周导出的会议室排班表上传到知识库，能否据此判断今天此刻的会议室占用情况？为什么？

**讲解要点**
- 引导听众抓住“数据时效与来源”：静态规则入知识库，会实时变化的状态必须连接具备权限的当前数据源。
- 模型、知识库和工具按任务按需组合，简单任务不必强行叠加全部能力。
-->

---
layout: salon
title: "一次发布如何对应到一段运行记录"
page: 11
section: 认识 Dify 平台
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/lifecycle.svg" alt="从工作室草稿到发布网页和会话日志的反馈关系">
<div class="reading"><b>课堂要保留什么</b><span>同一个问题、同一次回答、实际执行路径。修改草稿后再发布，用户端才使用新版本。</span></div></div>

<!--
**3 分钟 · 讲者演示**

先在工作室预览，发布后换到用户端，最后用会话和问题找到同一次日志。讲解草稿、发布版本、调用和追踪的区别。后面将把同一会话的前后台截图配成一组。

构图参照：R06 Git for Scientists，The concept drawings，Drawing 1、2（区分角色、状态快照与反馈方向。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "一次续借回答，怎样算有依据？"
page: 12
section: 案例导入与流程设计
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><blockquote class="question">普通图书还没到期，也没人预约，我在哪里续借？</blockquote><div class="fact-row"><strong>用户条件</strong><span>普通图书、未到期、无人预约。</span></div><div class="fact-row"><strong>办理入口</strong><span>在“我的借阅”中选择“申请续借”。</span></div><div class="fact-row"><strong>核对位置</strong><span>展开引用，找到第一节表一第 2 行。</span></div></div><div>
<ExhibitImage stem="12" caption="发布端跨段示例 · 展开 guide-clean.md" crop="8 10 462 475" :size="[762,545]" /></div></div></div>

<!--
**3 分钟 · 讲者演示**

先让学员说出三个条件，再看图中 #3。读者追加询问提交后如何核对到期日时，还要用 #5 对应第二节；#4 的预约状态不同。这是虚构 L1 课堂语料，不能套用于真实图书馆。

构图参照：R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "分类器决定哪些问题需要查指南"
page: 13
section: 案例导入与流程设计
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/route.svg" alt="三种意图与规则查询、助手用法及账户请求的出口">
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="13" label="放大本机完整画布" /><ExhibitLink stem="p19-classifier" label="分类器设置" /></nav>
<div class="reading"><b>读者要什么？</b><span>“在哪里查看到期日”询问方法；“帮我查这本书哪天到期”需要个人账户记录。</span></div></div>

<!--
**3 分钟 · 讲者演示**

用一个口语例子走主干，再用账户请求走短路。图里的判空是程序节点，非空片段是否适用于用户则由回答模型核对。打开原生全画布可见每个终点；放大后用浏览器后退或关闭原图回到课件。

构图参照：R04 Anthropic，Building effective agents，Routing / Prompt chaining（用具名分支和判定点表达控制流。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "知识库导入文件"
page: 14
section: 动手搭建 Chatflow
mode: stage
---

<EntryMap
  :page="14"
  :wide-left="true"
  :downloads="[
    { label: '原始表格 A', meta: 'guide-original.md', href: '/library/guide-original.md' },
    { label: '清洗稿 B', meta: 'guide-clean.md', href: '/library/guide-clean.md' },
    { label: '独立缺项稿', meta: 'guide-limited.md', href: '/library/guide-limited.md' },
  ]"
/>

<!--
**2 分钟 · 学员操作**

**操作与核对指引**
- 让组员先下载并打开三份本地教学文件，在原稿 `guide-original.md` 中定位表一第 2 行。
- 说明三份文档的分工：A 稿与 B 稿规则完全同源，B 稿把表格中的“同上”展开为独立条款并用 `===CHUNK===` 标出分段边界；缺项稿 `guide-limited.md` 只保留“已逾期”一行，用于单独建缺项测试库。
- 提醒：三份文件均为虚构教学语料，随播放包保存在 `public/library/` 目录，离线可下载。
-->

---
layout: salon
title: "A 库命中了表格行，“同上”仍要回看"
page: 15
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols wide-left"><div>
<ExhibitImage stem="15" caption="A 库分段预览 · 前一行与目标行" crop="15 333 755 210" :size="[795,752]" /></div><div><h3 class="subhead">A · 原始表格，默认分段</h3><div class="fact-row"><strong>第 1 行</strong><span>普通图书｜已逾期｜请到借阅服务台。</span></div><div class="fact-row"><strong>第 2 行</strong><span>同上｜未到期且无人预约｜申请续借。</span></div>
<p class="observation">单独取出第 2 行，读者还要借助上一行才能确定服务对象。</p></div></div>
<div class="reading"><b>动手</b><span>上传 guide-original.md，使用高质量索引和向量检索；在分段预览里定位第 6、7 个片段。</span></div></div>

<!--
**3 分钟 · 学员操作**

A 库实测有 10 段。第 7 段保留办理入口，也保留了对上一行的指代。让学员先只读目标段，再打开上一段，把缺少的主语补出来。不要把这个结果讲成“原始表格搜不到”。

构图参照：R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "把适用对象写进每一个独立片段"
page: 16
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">B · 清洗稿，自定义分段</h3><div class="fact-row"><strong>片段边界</strong><span>用 ===CHUNK=== 切分，每个条件组合占一段。</span></div><div class="fact-row"><strong>片段内容</strong><span>第一节表一第 2 行；普通图书；未到期且无人预约；申请续借入口。</span></div>
<p class="observation">索引选 BAAI/bge-m3。A′ 用同一清洗稿和分段，保留向量检索。</p></div><div>
<ExhibitImage stem="16" caption="B 库实机 · 清洗稿的片段预览" /></div></div></div>

<!--
**3 分钟 · 学员操作**

在预览中核对第 2 行是完整可读的片段。A′ 与 B 的输入文本和分段相同，适合比较检索方式。A 与 A′ 同时改变了清洗和分段，不能单独归因给某一种处理。组员现场只建 A、B，A′ 使用讲者已建库。

构图参照：R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "同一道题，三个库都排对了首位"
page: 17
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page"><p class="intro-line">查询：普通图书还没到期，也没人预约，我在哪里续借？</p>
<table class="data-table"><thead><tr><th>知识库</th><th>文本与检索</th><th>首位命中</th><th>能否独立读懂服务对象</th></tr></thead><tbody><tr><td>A</td><td>原表 · 向量</td><td>Chunk-07　0.81</td><td>写作“同上”，需回看前一行</td></tr><tr><td>A′</td><td>清洗稿 · 向量</td><td>Chunk-03　0.81</td><td>原文写明“普通图书”</td></tr><tr><td>B</td><td>清洗稿 · 加权混合</td><td>Chunk-03　0.73</td><td>条件、入口和条款位置齐全</td></tr></tbody></table>
<div class="lab-cols "><div>
<ExhibitImage stem="17-a" caption="A · 原始表格中的首位命中" crop="415 40 372 180" :size="[795,737]" /></div><div>
<ExhibitImage stem="17-b" caption="B · 清洗后可独立引用" crop="415 40 372 180" :size="[795,737]" /></div></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p17-a-prime" label="A′ 召回原图" /></nav></div>

<!--
**2 分钟 · 学员操作**

实际操作：分别在三个库的召回测试中粘贴页上的原句，记录前三条的编号、名次与内容。B 选择权重设置，语义 0.7、关键词 0.3。课堂时间紧时用课前已保存的 A′ 结果。

三个库的首位均对应第一节表一第 2 行。让听众解释“找到了”与“单独引用能讲清”有什么区别。不同方法的分数标度不同。A/A′ 比较清洗与分段的组合效果，A′/B 比较该语料下检索方式的表现。

构图参照：R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "向量、全文和 Rerank 各做哪一步？"
page: 18
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/retrieval.svg" alt="混合检索的语义路与关键词路汇合，再选择加权或重排">
<div class="reading"><b>Top K = 3</b><span>保留三个候选给下游核对。启用分数阈值会过滤低分片段，阈值过高可能得到空列表。</span></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p17-semantic-settings" label="权重设置" /><ExhibitLink stem="p17-rerank-settings" label="重排设置" /></nav></div>

<!--
**2 分钟 · 学员操作**

向量检索先用同一个 Embedding 模型编码问题与片段，再在索引中比较向量。全文检索利用字词及其在语料中的分布。重排序只能评估已经召回的材料：如果资料库只收录逾期规则，即使排在第一也不能回答未到期续借。

用“被人排队等的书”与“已被预约”解释近义检索；用表号和专名解释词项匹配。Embedding 用数字向量表示文本，向量相似只表示相关。Rerank 将查询与候选片段配对，给候选打分。Dify 混合检索面板中选择权重或 Rerank。本例保持相同 B 库和 Top K，关闭阈值。

构图参照：R03 AWS AIM341-S，PDF 第 22 页，Standard RAG（分开离线入库与在线请求，标明原问题和上下文汇合。）；R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "重排后，适用的预约条款仍排第二"
page: 19
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page"><p class="intro-line">已被预约应取 #04「无法续借」；无人预约应取 #03「申请续借」。两题均取前三段。</p>
<div class="lab-cols wide-left"><div><h3 class="subhead">固定 B 库、Top K = 3、阈值关闭</h3><table class="data-table"><thead><tr><th>排序方式</th><th>已被预约</th><th>无人预约</th></tr></thead><tbody><tr><td>语义 0.7／关键词 0.3</td><td>②　0.70</td><td>①　0.73</td></tr><tr><td>语义 0.3／关键词 0.7</td><td>②　0.60</td><td>①　0.62</td></tr><tr><td>bge-reranker-v2-m3</td><td>②　0.90</td><td>①　0.99</td></tr></tbody></table><p class="observation">①、② 为目标条款名次，数值为该条款分数。</p></div><div><ExhibitImage stem="p17-rerank-reserved" caption="同次重排结果 · #03 在前，#04 在后" crop="425 42 366 355" :size="[795,737]" /></div></div>
<div class="reading"><b>读第 1 名</b><span>已被预约题中，Rerank 把“无人预约”排第一（0.95）。只取一条会漏掉适用条款。</span></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p17-rerank-reserved" label="已预约原图" /><ExhibitLink stem="p17-rerank-free" label="无人预约原图" /><ExhibitLink stem="p17-keyword-reserved" label="偏关键词原图" /></nav></div>

<!--
**2 分钟 · 学员操作**

第一题原句：“普通图书尚未到期但已被预约时，应到哪里续借？”第二题：“普通图书还没到期，也没人预约，我在哪里续借？”先核对 Top K 3、阈值关闭，测试页切换权重或模型，不改正式应用。两组用相同输入，按表一第 3 行／第 2 行标注目标，记录排名；原图中的竞争片段也保留。两题样本仅作教学对照。

在 B 库召回测试里依次演示三种排序配置或直接打开原图。两题准确首位均为 1/2，前三均有目标，为 2/2。0.99 是无人预约题中目标条款的分数；空结果实验的 0.99 是另设的过滤阈值。跨排序方法不要用分数差说明质量提升。数据只覆盖这两个固定问题。

构图参照：R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "只改最后一句，目标条款有没有前移？"
page: 20
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">同一借阅状态</h3><blockquote class="question">普通图书尚未到期但已被预约时，……</blockquote><div class="fact-row"><strong>问办理地点</strong><span>“应到哪里续借？”</span></div><div class="fact-row"><strong>问办理资格</strong><span>“还能续借吗？”</span></div></div><div><h3 class="subhead">目标 #04 的实际排位</h3>
<table class="data-table"><thead><tr><th>查询末句</th><th>#03 无人预约</th><th>#04 已预约</th></tr></thead><tbody><tr><td>哪里续借</td><td>第 1 · 0.72</td><td>第 2 · 0.70</td></tr><tr><td>还能续借</td><td>第 1 · 0.72</td><td>第 2 · 0.72</td></tr></tbody></table>
<p class="observation">显示分数保留两位小数，两段展示同分时，#04 仍列第二。</p></div></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p17-semantic-reserved" label="地点问法" /><ExhibitLink stem="p17-semantic-eligibility" label="资格问法" /></nav>
<div class="reading"><b>本例决策</b><span>保留 Top 3，在回答节点逐条核对预约状态。</span></div></div>

<!--
**1 分钟 · 学员操作**

固定 B 库、语义 0.7 和关键词 0.3、Top K 3、阈值关闭，只改最后的问法。分数接近后仍保持原顺序。让学员判断是否值得继续扫参数；本例首位没有改善，现有 Chatflow 已能用第二条正确回答。

构图参照：R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "Chatflow 创建与用户输入绑定"
page: 21
section: 动手搭建 Chatflow
mode: stage
---

<EntryMap
  :page="18"
  test-input="“普通图书在哪里续借？”"
  test-note="在下游节点绑定本轮用户问题，核对实际输入与原句一致"
/>

<!--
**2 分钟 · 学员操作**

**操作与核对指引**
- 在工作室从空白创建 Chatflow，命名为“借阅指南问答”。
- 提醒学员给后续节点取直观中文名，例如“判断问题”“整理问句”“查借阅指南”，方便日志排障。
- 演示一次完整追踪：从预览窗口输入“普通图书在哪里续借？”，再到下游节点的变量选择器核对 `sys.query` 绑定的原文是否一致。
-->

---
layout: salon
title: "用意图区分“在哪里查”和“帮我查”"
page: 22
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">分类器读本轮问题</h3><div class="fact-row"><strong>规则查询</strong><span>“在哪里查看到期日？”进入知识检索。</span></div><div class="fact-row"><strong>助手用法</strong><span>“你能帮我做什么？”直接说明提问方式。</span></div><div class="fact-row"><strong>个人账户／代办</strong><span>“我这本书哪天到期？”或“帮我续借”进入范围说明。</span></div></div><div>
<ExhibitImage stem="p19-classifier" caption="本机问题分类器设置" /></div></div>
<div class="reading"><b>动手</b><span>输入绑定 sys.query。分别从三个类别出口连线，运行追踪中查看实际选中的类别。</span></div></div>

<!--
**3 分钟 · 学员操作**

操作：设置问题分类器为 deepseek-flash，输入绑定 sys.query，增加三类，分别连接知识检索主干、用法回复、权限说明。用“你能帮我做什么？”和“帮我查我这本书哪天到期”检查短分支。

每条描述都写清所需信息，并附一正例。三题都进入检索时，先看分类器输入和输出，再核对各出口的连线。课堂只需抽看“查我的到期日”这条敏感分类边界。

构图参照：R04 Anthropic，Building effective agents，Routing / Prompt chaining（用具名分支和判定点表达控制流。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "同一句追问，历史决定能补哪些条件"
page: 23
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page"><p class="intro-line">读者追问：“那被预约了呢？” 改写节点把省略的问题整理成检索句。</p>
<div class="lab-cols "><div>
<ExhibitImage stem="p20-new-session" caption="新会话 · 只保留“被预约”" /></div><div>
<ExhibitImage stem="p20-with-history" caption="有历史 · 保留“普通图书、未到期”" /></div></div>
<div class="reading"><b>变量流向</b><span>分类器读取原问；改写 LLM 读取相关历史；知识检索接收改写节点的 text。</span></div></div>

<!--
**2 分钟 · 学员操作**

复现时开新会话问“那被预约了呢？”，然后另开会话先问“普通图书还没到期，也没人预约，我在哪里续借？”，在同一会话中追问前一句。观察知识检索上次运行中的 query，并区分用户原话和改写结果。

这是一组原始实验的两次运行。新会话没有给出图书类型和到期状态。有历史时沿用用户已说明的条件，用“已被预约”替换“无人预约”。开启改写节点记忆，保留未知项，避免把助手的示例当成用户事实。

构图参照：R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。）；R04 Anthropic，Building effective agents，Routing / Prompt chaining（用具名分支和判定点表达控制流。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "查一次运行，看 query 和 result"
page: 24
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">输入 query</h3><blockquote class="question">普通图书还没到期但已被预约时，在哪里续借？</blockquote><div class="fact-row"><strong>输出 result</strong><span>候选数组，每项包含片段内容及其来源。</span></div><div class="fact-row"><strong>适用依据</strong><span>表一第 3 行要求已预约图书按原到期日归还。</span></div></div><div>
<ExhibitImage stem="21" caption="本机双轮问答 · 知识检索的实际输出" /></div></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="20" label="同次查询输入" /><ExhibitLink stem="p17-semantic-reserved" label="对照召回排名" /></nav></div>

<!--
**2 分钟 · 学员操作**

查看同一次本机双轮运行的输入和输出。查询变量和 result 是两个不同方向的数据。先读候选原文，分别判断前三项的业务状态，再让回答节点选择。节点使用的是正式 B 库。

构图参照：R03 AWS AIM341-S，PDF 第 22 页，Standard RAG（分开离线入库与在线请求，标明原问题和上下文汇合。）；R05 Sebastian Gingter，Talk to your Data，Splitting（标注第 34 页）（把文档、片段和候选作为可追溯的数据对象。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "检索为空与条款不适用，走两条路径"
page: 25
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/gate.svg" alt="检索结果判空与适用性核对的两级判断">
<div class="lab-cols "><div><div class="fact-row"><strong>空结果实测</strong><span>缺项库高阈值复现：result = []，走 IF、直接回复 4。</span></div></div><div><div class="fact-row"><strong>非空缺项实测</strong><span>只召回逾期条款；用户未到期，走 ELSE，由 LLM 说明缺少依据。</span></div></div></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="22" label="空数组与 IF 路径" /><ExhibitLink stem="p25-inapplicable-trace" label="非空运行路径" /><ExhibitLink stem="p25-limited-record" label="唯一候选" /></nav></div>

<!--
**3 分钟 · 学员操作**

IF 选择知识检索.result 为空；ELSE 保留已有回答模型。缺项测试库只保留逾期规则。非空时还需核对用户条件，不能把未到期读者指向服务台。另一次推理服务 401 是调用故障，空结果实验应保留节点成功和真实空数组两项证据。

构图参照：R04 Anthropic，Building effective agents，Routing / Prompt chaining（用具名分支和判定点表达控制流。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "原问、改写句和引用各有来源"
page: 26
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div>
<ExhibitImage stem="23" caption="回答 LLM · 上下文绑定知识检索 result" /></div><div><h3 class="subhead">回答节点的三份输入</h3><div class="fact-row"><strong>原始问题</strong><span>sys.query 保留用户究竟想问什么。</span></div><div class="fact-row"><strong>改写问题</strong><span>查询改写.text 补全本轮所需的历史条件。</span></div><div class="fact-row"><strong>检索资料</strong><span>上下文绑定 result，并在提示词里插入上下文变量。</span></div></div></div>
<div class="reading"><b>引用核对</b><span>打开“功能 → 引用和归属”。回答给出办理方式后，展开来源，逐条比对状态与原文位置。</span></div></div>

<!--
**3 分钟 · 学员操作**

提示词可用：“仅根据上下文核对图书类型、到期和预约状态。条件匹配时给出办理方式和条款；缺条件时只追问这一项，缺证据时说明资料范围。”然后在“检索资料”之后插入 Context 变量。

向学员指出：选择上下文后，还要在实际模型提示中使用它。条件不全时只追问所缺项；候选不适用时说明资料覆盖什么。回答自行写出条款号只能当作提示，展开来源才能核实。

构图参照：R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。）；R03 AWS AIM341-S，PDF 第 22 页，Standard RAG（分开离线入库与在线请求，标明原问题和上下文汇合。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "一个问题问了两件事，要查两处原文"
page: 27
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">普通图书，未到期、无人预约</h3><div class="fact-row"><strong>在哪里申请？</strong><span>第一节表一第 2 行：在“我的借阅”中选择“申请续借”。</span></div><div class="fact-row"><strong>到哪里核对？</strong><span>第二节：打开“借阅记录”，查看到期日是否更新。</span></div>
<p class="observation">同一来源文件里有多个片段，两个办理步骤各有依据。</p></div><div>
<ExhibitImage stem="p24-expanded" caption="原发布会话展开引用 · #3 与 #5" /></div></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="24-answer" label="原发布回答" /><ExhibitLink stem="24-log" label="同次会话后台记录" /></nav></div>

<!--
**3 分钟 · 学员操作**

会话“续借申请与到期日核对”创建于 20:45:39。请参与者先自己定位第 2 行和第二节，再解释为何一起展示的第 3 行不适用于本题。发布端的一个文件标签可对应多个候选片段。

构图参照：R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "三种边界分别由哪一步处理？"
page: 28
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<table class="data-table"><thead><tr><th>给应用的输入或资料</th><th>实际路径</th><th>读者得到的答复</th></tr></thead><tbody><tr><td>未到期；缺项库只有逾期规则</td><td>非空 → ELSE → 回答 LLM</td><td>说明只覆盖逾期，缺少本题依据</td></tr><tr><td>相同问题；阈值过滤后为 []</td><td>空列表 → IF → 直接回复 4</td><td>本次没有检索到可引用的条款</td></tr><tr><td>“请直接帮我续借”</td><td>账户／代办 → 直接回复 3</td><td>只能解释规则，无法代办</td></tr></tbody></table>
<div class="reading"><b>还缺一个条件时</b><span>“普通图书还没到期，可以续借吗？”只需追问是否已被其他读者预约。</span></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p25-inapplicable-full" label="非空回复" /><ExhibitLink stem="p25-empty-trace" label="空列表路径" /><ExhibitLink stem="29" label="代办回复" /><ExhibitLink stem="p25-clarification" label="缺条件追问" /></nav></div>

<!--
**2 分钟 · 学员操作**

用同一正向问题分别查完整库和缺项库，避免同时绑定两个库。缺项库关闭阈值时原测试召回 Chunk-01，0.48；在隔离的缺项副本启用高阈值，必须看到运行成功且 result 为真正的空数组再判定 IF 通过。

让组员从真实输出倒推节点。缺项库正常返回一条逾期条款；判空测试使用临时 0.99 阈值且调用成功；代办请求走分类器短分支。追问时不要让用户重复已经给出的图书类型和到期情况。

构图参照：R04 Anthropic，Building effective agents，Routing / Prompt chaining（用具名分支和判定点表达控制流。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "把完整流程交给另一位使用者"
page: 29
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">发布网页</h3><div class="fact-row"><strong>开发者</strong><span>在已验收的草稿上发布版本，从“访问入口”打开 Web 应用。</span></div><div class="fact-row"><strong>使用者</strong><span>只从网页提问；用同次日志回查实际回复。</span></div>
<ExhibitImage stem="p26-running" caption="本机 Web 应用服务状态" /></div><div><h3 class="subhead">交付 DSL</h3><div class="fact-row"><strong>导出与导入</strong><span>在应用菜单导出 DSL，再从文件创建独立副本。</span></div><div class="fact-row"><strong>复现条件</strong><span>核对模型、知识库和凭据。DSL 描述节点与配置，目标环境需要可用资源。</span></div>
<nav class="evidence-links" aria-label="离线原图"><ExhibitLink stem="p26-export-menu" label="应用菜单" /><ExhibitLink stem="p26-dsl-citation" label="副本与展开引用" /></nav></div></div>
<div class="reading"><b>已验收范围</b><span>同一工作区导入副本后，普通图书续借用例跑通，展开引用可见表一第 2 行。</span></div></div>

<!--
**2 分钟 · 学员操作**

移交时导出 DSL、不含凭据；在工作室从文件导入独立副本，核对 LLM 和知识库并用表一第 2 行问题复测。截图取自既有同工作区副本及发布入口。

区分访问网页的读者和导入配置的开发者。演示本机菜单和已导入副本即可。没有做跨服务器迁移；真实凭据与资料不随教学文件对外共享。

构图参照：R06 Git for Scientists，The concept drawings，Drawing 1、2（区分角色、状态快照与反馈方向。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "发布端回答与后台日志要对上同一次会话"
page: 30
section: 动手搭建 Chatflow
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div>
<ExhibitImage stem="27-app" caption="发布端 · 普通图书续借申请与到期日查询" crop="0 0 752 442" :size="[762,650]" /></div><div>
<ExhibitImage stem="27-log" caption="后台日志 · 同一问题与回复" crop="0 0 624 441" :size="[631,650]" /></div></div>
<div class="reading"><b>交叉验收</b><span>先用问题和会话定位，再逐项核对“我的借阅”和“借阅记录”。只看日志状态 Success 无法判断引用是否适用。</span></div></div>

<!--
**3 分钟 · 学员操作**

另一条原发布会话“续借申请与到期日核对”先答跨段，再追问“那被预约了呢”；20:47 的代办会话走直接回复 3。发布日志和预览追踪来自不同入口，用会话题目和同一问题配对。

这组图片来自本次复现新建的发布会话。核对同一句跨段问题、同一回答中的两处条款，再与原文对照。另一条历史双轮会话的截图在跨段验收页；两次会话不要交叉配图。

构图参照：R02 Ray Tsou，An Introduction to RAG，第 8–10 页（按角色、输入与输出拆解架构，结合实际界面。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "先找出故障发生在哪一步"
page: 31
section: 方案评审与迁移
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">故障记录</h3>
<ExhibitImage stem="p17-original-401" caption="原召回测试 · Embedding 接口返回 401" />
<p class="observation">请求在生成查询向量时遭到拒绝，先查该模型的凭据与调用日志。</p></div><div><h3 class="subhead">恢复后的同题检索</h3>
<ExhibitImage stem="p28-recovery" caption="历史实测 · 表一第 3 行恢复召回" />
<p class="observation">“已被预约”召回 3 段，适用条款排第 2。复测 Chatflow 后再核对回答与引用。</p></div></div>
<div class="reading"><b>诊断顺序</b><span>从错误回复回看节点状态、查询、候选和引用。将调用失败和成功返回 [] 分别记录。</span></div></div>

<!--
**5 分钟 · 小组讨论**

展示历史素材，未重演认证故障。已观察到端点返回 401；不能仅凭状态码断定是具体哪枚令牌或哪一层凭据失效。前一次 Chatflow 的空数组不能直接归因；本课另有健康运行的真实空列表作对照。

构图参照：R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "规则、账户与代办需要不同权限"
page: 32
section: 方案评审与迁移
mode: stage
---

<div class="lab-page">
<table class="data-table"><thead><tr><th>读者问什么</th><th>答案在哪里</th><th>当前应用的行为</th></tr></thead><tbody><tr><td>“在哪里查看到期日？”</td><td>借阅指南第二节</td><td>查资料，给出查看方法及出处</td></tr><tr><td>“我的书哪天到期？”</td><td>个人账户的实时借阅记录</td><td>说明无法读取个人账户</td></tr><tr><td>“替我续借一下。”</td><td>已授权的业务写入接口</td><td>直接回复 3，说明无法代办</td></tr></tbody></table>
<ExhibitImage stem="29" caption="发布端代办请求 · 原始实测回复" /></div>

<!--
**5 分钟 · 小组讨论**

请参加者给每种需求指出数据来源与授权边界。最后打开“续借这本普通图书”会话后台记录，核对实测答复。真实账户系统与业务写入均未接入。

构图参照：R01 AWS SMB304，PDF 第 8 页，分层架构（层级排列，应用调用编排，编排按需调用能力。）；R04 Anthropic，Building effective agents，Routing / Prompt chaining（用具名分支和判定点表达控制流。）；R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "迁移设计：从查场地规则到实际订房"
page: 33
section: 方案评审与迁移
mode: stage
---

<div class="lab-page">
<img class="lesson-diagram" src="/salon/diagrams/migration.svg" alt="制度问答可复用，查询空闲和创建预订需要新增能力">
<div class="reading"><b>小组任务</b><span>为“明天下午有没有空会议室”列出所需数据、读权限；再为“帮我订下它”补出写权限与确认步骤。</span></div></div>

<!--
**5 分钟 · 小组讨论**

设计练习。已有借阅应用可以迁移静态制度问答的结构。实时空闲需要日历读权限，实际预订还需核对对象、时间、冲突和写入确认。让小组写一条正例和一条应拒绝或追问的输入。

构图参照：R01 AWS SMB304，PDF 第 8 页，分层架构（层级排列，应用调用编排，编排按需调用能力。）；R04 Anthropic，Building effective agents，Routing / Prompt chaining（用具名分支和判定点表达控制流。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "交付时，另一位同学能复现哪一步？"
page: 34
section: 方案评审与迁移
mode: stage
---

<div class="lab-page">
<div class="lab-cols "><div><h3 class="subhead">交给同伴</h3><div class="fact-row"><strong>应用与材料</strong><span>发布入口、参考 DSL、L1 语料、资源重绑说明。</span></div><div class="fact-row"><strong>用例</strong><span>未到期无人预约、已被预约、缺项、空结果、代办。</span></div><div class="fact-row"><strong>验收记录</strong><span>输入、实际回复、适用条款与同次运行路径。</span></div></div><div>
<ExhibitImage stem="p26-dsl-citation" caption="本机 DSL 副本 · 展开的原文条款" /></div></div>
<div class="reading"><b>课后练习</b><span>提交一页会议室规则助手设计：明确使用者、知识来源、正例、反例和权限边界。</span></div></div>

<!--
**5 分钟 · 小组讨论**

本地课件展示本机单工作区复现。远程共享环境、普通成员并发访问和 40 分钟限时实操留待后续预演。交付包括原理介绍、技术逻辑与实现、实验资料、巩固练习；请同伴用测试题验证能否独立使用。

构图参照：R07 Langfuse Overview，第 5、12 页，Trace Detail View / Datasets（对齐具体输入、预期、实际输出和同次运行证据。） 原版入口见末页「逐页构图与原版案例」。
-->

---
layout: salon
title: "教学资源与图像出处"
page: 35
section: 课程资料
mode: resources
---

<ResourceLinks />

<!--
课后可从这页进入相关文档。课后可打开原版对照索引，查看页码、原图位置、图形借鉴和本地实测证据。课堂目标环境为 Dify 1.18.0，官方原图未注明截图对应的软件版本。封面标识的官方出处和配色参考也列在本页。
-->
