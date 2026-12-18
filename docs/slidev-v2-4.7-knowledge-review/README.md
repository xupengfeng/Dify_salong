# Dify 与大模型应用开发 · 40 页审阅图册（4.7 知识内容修订版）

> **版本定位**：本图册及配套播放包为 **4.7 知识内容修订版**（已完成 P23 布局修复及 A/B/C/D 四批共 31 页知识内容深化、实验证据对齐与 P40 资源冻结基线更新，**并非最终视觉定稿**；全稿文字表达、技术绘图、页面排版与最终播放专项将在后续阶段集中实施）。  
> **历史基线保留**：原 `3e9efe4` [40 页初稿播放包](../../materials/Dify技术沙龙-P01-P40初稿播放包.zip) 与 [40 页初稿审阅图册](../slidev-v2-p01-p40/README.md) 均原样保留，未作覆盖。

[下载知识内容修订版播放包](../../materials/Dify技术沙龙-P01-P40知识内容修订版播放包.zip) · [历史初稿播放包（3e9efe4）](../../materials/Dify技术沙龙-P01-P40初稿播放包.zip) · [工程与启动说明](../../materials/slidev-v2/README.md) · [讲者备注](../../materials/slidev-v2/slides.md) · [P31 讲者窗口实测](p31-presenter.jpg)

---

## 一、4.7 知识修订收尾与 D 批验收总览

| 核验维度 | 核验结果 | 说明 |
| --- | --- | --- |
| 知识修订总进度 | **31 / 31 页（100%）** | A 批 16 页（`1a416c4`）＋ A01–A04 与 B 批 10 页（`93ddff2`）＋ C 批 4 页与 P29/P32 微调（`193c70b`）＋ D 批 P40（本批），另有 9 页保留原知识主干 |
| K01–K09 全部技术约束 | **9 / 9 落实** | K01–K05（A 批）、K06–K07（B 批）、K08（C 批 P36）、**K09（D 批 P40 锚定已存在冻结提交 `193c70b`，不引用未生成的自身 SHA）** |
| P40 资源与链接核验 | **21 / 21 通过** | 14 项仓库文档及锚点全部经 `git show 193c70b:...` 实证存在且无 `530f29e` 旧基线残留；3 份 L1 语料经本机 `play.mjs` 实测 HTTP 200 可离线下载；4 项 Dify 官方链接实测 HTTP 200 |
| 全稿结构与工程检查 | **通过（0 偏差）** | **40 页、84 次页内揭示、124 个投影画面**；`[click]` 与 frontmatter 0 偏差、UnoCSS 0 冲突、0 个 KaTeX 文件 |
| 全量 124 态 CDP 几何检测 | **通过（124/124 态）** | Chrome CDP 遍历 P01–P40 全部 124 个 `1280×720` 画面及 P40 `960×540` 画面（[p40-960](960x540/p40-0.jpg)），越界/溢出/摘要重叠均为 **0 项** |
| 知识内容修订版播放包 | **已构建并核验** | [Dify技术沙龙-P01-P40知识内容修订版播放包.zip](../../materials/Dify技术沙龙-P01-P40知识内容修订版播放包.zip)（1.58 MB、151 项、含 `dist/`、`play.mjs`、`播放.cmd`、`播放说明.txt`、`LICENSES.txt`，0 个 KaTeX 文件） |

分批留档入口：[P23 修复验收](../slidev-v2-p23-fix/README.md) · [A 批 16 页验收](../slidev-v2-4.7-batch-a/README.md) · [B 批 10 页验收](../slidev-v2-4.7-batch-b/README.md) · [C 批 4 页验收](../slidev-v2-4.7-batch-c/README.md)

| 章节 | 页码 | 画面 | 重点 |
| --- | --- | ---: | --- |
| [平台认知](#platform) | P01–P07 | 18 | 平台职责、能力架构、双维选型、三类授权域与发布闭环 |
| [核心技术](#model) | P08–P21 | 54 | [模型、上下文与编排](#model) · [知识与检索](#rag) · [工具、Agent 与评价](#tools) |
| [应用设计](#design) | P22–P24 | 9 | 服务边界、验收用例与四至十节点控制流/数据流 |
| [实战](#lab) | P25–P35 | 30 | [环境](#p25) · [建库](#p26) · [召回评价](#p28) · [搭建](#p29) · [改写](#p31) · [判空](#p32) · [诊断矩阵](#p34) · [交接](#p35) |
| [总结与迁移](#transfer) | P36–P39 | 12 | [诊断复测（K08）](#p36) · [最小必要选型](#p37) · [并发与幂等](#p38) · [全课知识体系](#p39) |
| [查阅入口](#resources) | P40 | 1 | [K09 冻结基线 `193c70b` 资源索引与离线语料](#p40) |

---

<a id="platform"></a>

## 第一章　Dify 平台认知

<a id="p01"></a>

### P01　课程导览

![P01 封面](p01-0.jpg)

[封面](p01-0.jpg) · [编辑本页](../../materials/slidev-v2/components/TitlePage.vue)

<a id="p02"></a>

### P02　从一次模型调用到可复用的 AI 应用

![P02 纳入与排除](p02-2.jpg)

[字段与规则](p02-0.jpg) → [两项实测输出](p02-1.jpg) → [纳入与排除](p02-2.jpg) · [编辑本页](../../materials/slidev-v2/components/MeetingTasks.vue)

<a id="p03"></a>

### P03　Dify 在 AI 应用开发中的定位

![P03 平台与框架分工](p03-1.jpg)

[四类工程职责](p03-0.jpg) → [平台与框架分工](p03-1.jpg) · [编辑本页](../../materials/slidev-v2/components/PlatformRoles.vue)

<a id="p04"></a>

### P04　Dify 平台总体能力架构

![P04 管理与运行（K01）](p04-2.jpg)

[应用入口](p04-0.jpg) → [按需调用资源](p04-1.jpg) → [管理与运行（K01）](p04-2.jpg) · [编辑本页](../../materials/slidev-v2/components/PlatformMap.vue)

<a id="p05"></a>

### P05　Dify 的应用类型与选型

![P05 五类双维对照](p05-2.jpg)

[单次与多轮](p05-0.jpg) → [预设与动态](p05-1.jpg) → [五类双维对照](p05-2.jpg) · [编辑本页](../../materials/slidev-v2/components/AppChoices.vue)

<a id="p06"></a>

### P06　模型、知识与工具的接入和调用

![P06 三类接口授权域](p06-2.jpg)

[工作区准备与绑定](p06-0.jpg) → [应用 API 授权域](p06-1.jpg) → [三类接口授权域](p06-2.jpg) · [编辑本页](../../materials/slidev-v2/components/ResourceCalls.vue)

<a id="p07"></a>

### P07　AI 应用的开发、发布与持续迭代

![P07 定位与复测](p07-2.jpg)

[发布路径](p07-0.jpg) → [核对原文](p07-1.jpg) → [定位与复测](p07-2.jpg) · [编辑本页](../../materials/slidev-v2/components/ReleaseCycle.vue)

---

<a id="model"></a>

## 第二章　模型、上下文与编排

<a id="p08"></a>

### P08　从 Token 到自回归生成

![P08 Softmax 与前缀更新](p08-3.jpg)

[切分单位](p08-0.jpg) → [编码器对照](p08-1.jpg) → [Logits 与 Softmax](p08-2.jpg) → [联合概率与前缀更新](p08-3.jpg) → [核对事实](p08-4.jpg) · [编辑本页](../../materials/slidev-v2/components/TokenSequence.vue)

<a id="p09"></a>

### P09　Prompt 中的任务规则与输出约束

![P09 四类组成与结构化边界](p09-2.jpg)

[四类通用组成](p09-0.jpg) → [判定规则](p09-1.jpg) → [缺项与结构化边界](p09-2.jpg) · [编辑本页](../../materials/slidev-v2/components/PromptEvidence.vue)

<a id="p10"></a>

### P10　上下文窗口里有哪些信息

![P10 三种上下文概念（K02）](p10-0.jpg)

[三种上下文概念](p10-0.jpg) → [可用不等于收到](p10-1.jpg) → [实际输入核对](p10-2.jpg) → [Dify Context 字段引用](p10-3.jpg) · [编辑本页](../../materials/slidev-v2/components/ContextWindow.vue)

<a id="p11"></a>

### P11　LLM、Embedding 与 Rerank 的分工

![P11 核对适用性](p11-2.jpg)

[三种输出](p11-0.jpg) → [对应输入](p11-1.jpg) → [核对适用性](p11-2.jpg) · [编辑本页](../../materials/slidev-v2/components/ModelOutputs.vue)

<a id="p12"></a>

### P12　Workflow 的数据流与控制流

![P12 控制流与数据流作用域（A01）](p12-0.jpg)

[控制流与数据流](p12-0.jpg) → [变量类型与引用](p12-1.jpg) → [误回原文排查](p12-2.jpg) → [绑定核查](p12-3.jpg) · [编辑本页](../../materials/slidev-v2/components/WorkflowTrace.vue)

<a id="p13"></a>

### P13　Chatflow 如何处理多轮追问

![P13 三种会话机制（K03/A02）](p13-3.jpg)

[单句追问](p13-0.jpg) → [未知条件](p13-1.jpg) → [恢复历史](p13-2.jpg) → [三种会话机制](p13-3.jpg) · [编辑本页](../../materials/slidev-v2/components/ConversationHistory.vue)

---

<a id="rag"></a>

## 第二章　知识与检索

<a id="p14"></a>

### P14　RAG 的入库与问答

![P14 四类知识利用方式对照](p14-0.jpg)

[四类知识利用方式](p14-0.jpg) → [在线取回条款](p14-1.jpg) → [原问与证据](p14-2.jpg) · [编辑本页](../../materials/slidev-v2/components/RagStages.vue)

<a id="p15"></a>

### P15　文档清洗与分段中的指代关系

![P15 文档治理先于分段索引](p15-3.jpg)

[孤立原文](p15-0.jpg) → [相邻重叠局限](p15-1.jpg) → [追溯指代](p15-2.jpg) → [治理与分段分层](p15-3.jpg) · [编辑本页](../../materials/slidev-v2/components/ChunkBoundaries.vue)

<a id="p16"></a>

### P16　Embedding 与向量相似度

![P16 判断适用性](p16-2.jpg)

[等比例几何](p16-0.jpg) → [计算余弦](p16-1.jpg) → [判断适用性](p16-2.jpg) · [编辑本页](../../materials/slidev-v2/components/EmbeddingAngles.vue)

<a id="p17"></a>

### P17　向量检索、全文检索与混合召回

![P17 交集与去重](p17-2.jpg)

[双路召回](p17-0.jpg) → [交集](p17-1.jpg) → [合并去重](p17-2.jpg) · [编辑本页](../../materials/slidev-v2/components/HybridSets.vue)

<a id="p18"></a>

### P18　Rerank、Top K 与分数阈值

![P18 两层运行时与独立观察入口（K04）](p18-3.jpg)

[库内排序与非配额权重](p18-0.jpg) → [重排得分](p18-1.jpg) → [节点 Top K 限数](p18-2.jpg) → [阈值过滤风险](p18-3.jpg) · [编辑本页](../../materials/slidev-v2/components/CandidateRanking.vue)

---

<a id="tools"></a>

## 第二章　工具、Agent 与可靠性

<a id="p19"></a>

### P19　工具调用中的请求与执行

![P19 能力接入分层（K05）](p19-0.jpg)

[四层职责分工](p19-0.jpg) → [模型结构化请求](p19-1.jpg) → [参数解析与鉴权](p19-2.jpg) → [结果回传](p19-3.jpg) → [写入边界](p19-4.jpg) · [编辑本页](../../materials/slidev-v2/components/ToolSequence.vue)

<a id="p20"></a>

### P20　Workflow 与 Agent 的决策方式

![P20 动态反馈与四类护栏](p20-3.jpg)

[决策依据](p20-0.jpg) → [预设路径](p20-1.jpg) → [Agent 动态循环](p20-2.jpg) → [停止护栏](p20-3.jpg) · [编辑本页](../../materials/slidev-v2/components/DecisionPaths.vue)

<a id="p21"></a>

### P21　运行追踪与回答可靠性

![P21 单次追踪与成组评价（A03）](p21-4.jpg)

[执行路径](p21-0.jpg) → [检索句](p21-1.jpg) → [候选](p21-2.jpg) → [模型输入](p21-3.jpg) → [引用核对与评价](p21-4.jpg) · [编辑本页](../../materials/slidev-v2/components/AnswerTrace.vue)

---

<a id="design"></a>

## 第三章　案例需求与应用设计

<a id="p22"></a>

### P22　服务范围从数据来源和权限确定

![P22 写入边界](p22-1.jpg)

[规则与账户](p22-0.jpg) → [写入边界](p22-1.jpg) · [编辑本页](../../materials/slidev-v2/components/ServiceScope.vue)

<a id="p23"></a>

### P23　把续借条件转成验收用例

![P23 已被预约（P0 已修复）](p23-2.jpg)

[条件缺失](p23-0.jpg) → [无人预约](p23-1.jpg) → [已被预约](p23-2.jpg) · [编辑本页](../../materials/slidev-v2/components/AcceptanceCases.vue)

<a id="p24"></a>

### P24　从最小 RAG 到完整 Chatflow

![P24 十节点控制流与数据流（A04）](p24-3.jpg)

[四节点](p24-0.jpg) → [七节点分流](p24-1.jpg) → [八节点改写](p24-2.jpg) → [十节点判空](p24-3.jpg) · [编辑本页](../../materials/slidev-v2/components/AssistantPlan.vue)

---

<a id="lab"></a>

## 第四章　智能问答助手实战

<a id="p25"></a>

### P25　实验环境与交付目标

![P25 权限边界与三类模型（K06）](p25-0.jpg)

[权限边界与模型](p25-0.jpg) → [交付目标与正例证据](p25-1.jpg) · [编辑本页](../../materials/slidev-v2/components/LabStart.vue)

<a id="p26"></a>

### P26　B 库的建库配置与分段结果

![P26 三层配置与分段对照](p26-1.jpg)

[三层建库配置](p26-0.jpg) → [分段 03/04 对照](p26-1.jpg) · [编辑本页](../../materials/slidev-v2/components/BuildLibrary.vue)

<a id="p27"></a>

### P27　三库同题检索与片段完整性

![P27 三库对照与比较边界](p27-1.jpg)

[A 与 A′ 对照](p27-0.jpg) → [三库与策略边界](p27-1.jpg) · [编辑本页](../../materials/slidev-v2/components/CompareLibraries.vue)

<a id="p28"></a>

### P28　两道原题在三种排序配置下的表现

![P28 两题三配置与评价口径](p28-2.jpg)

[实验前提与配置](p28-0.jpg) → [已预约题前两项](p28-1.jpg) → [完整前提与 Hit@K 口径](p28-2.jpg) · [编辑本页](../../materials/slidev-v2/components/RankingEvidence.vue)

<a id="p29"></a>

### P29　从空白 Chatflow 搭建最小 RAG

![P29 两层参数与变量传递](p29-1.jpg)

[四节点画布](p29-0.jpg) → [两层参数与变量实证](p29-1.jpg) → [同次答复与 #3 引用](p29-2.jpg) · [编辑本页](../../materials/slidev-v2/components/MinimalAssistant.vue)

<a id="p30"></a>

### P30　意图分类与三条执行路径

![P30 规则查询与权限边界](p30-3.jpg)

[分类模型与短分支](p30-0.jpg) → [V02 代办](p30-1.jpg) → [V03 用法](p30-2.jpg) → [V04 规则](p30-3.jpg) · [编辑本页](../../materials/slidev-v2/components/IntentRouting.vue)

<a id="p31"></a>

### P31　多轮追问中的查询改写

![P31 两处收紧要点与 V10 分数来源](p31-3.jpg)

[V05 首次偏差](p31-0.jpg) → [两处提示收紧与 V08](p31-1.jpg) → [同会话 V10](p31-2.jpg) → [V10 分数来源与答复](p31-3.jpg) · [讲者窗口](p31-presenter.jpg) · [编辑本页](../../materials/slidev-v2/components/RewriteHistory.vue)

<a id="p32"></a>

### P32　判空与条款适用性

![P32 程序判空与模型核对适用性](p32-2.jpg)

[V11 正常召回](p32-0.jpg) → [V12 确定性判空](p32-1.jpg) → [V13 非空拒套用](p32-2.jpg) · [编辑本页](../../materials/slidev-v2/components/EvidenceGates.vue)

<a id="p33"></a>

### P33　同一轮回答的两处原文依据

![P33 核对日期](p33-1.jpg)

[申请入口](p33-0.jpg) → [核对日期](p33-1.jpg) · [编辑本页](../../materials/slidev-v2/components/CrossReference.vue)

<a id="p34"></a>

### P34　边界测试与故障定位

![P34 五类边界与故障统一诊断矩阵](p34-2.jpg)

[V15 条件缺失](p34-0.jpg) → [V16 超出范围](p34-1.jpg) → [五类统一诊断矩阵与 401 隔离](p34-2.jpg) · [编辑本页](../../materials/slidev-v2/components/BoundaryChecks.vue)

<a id="p35"></a>

### P35　从本机预览到应用交接

![P35 导出安全与跨环境复现（K07）](p35-1.jpg)

[草稿预览与历史发布](p35-0.jpg) → [导出安全与跨环境复现](p35-1.jpg) · [编辑本页](../../materials/slidev-v2/components/AppHandoff.vue)

---

<a id="transfer"></a>

## 第五章　技术总结与场景迁移

<a id="p36"></a>

### P36　从运行现象确定优化顺序

![P36 工程诊断与三类验证状态（K08）](p36-1.jpg)

[历史实测与后续复测](p36-0.jpg) → [待执行复测边界](p36-1.jpg) · [编辑本页](../../materials/slidev-v2/components/ReliabilityReview.vue)

<a id="p37"></a>

### P37　AI 应用技术方案选型

![P37 最小必要能力选型矩阵](p37-4.jpg)

[横读待办](p37-0.jpg) → [比较权限](p37-1.jpg) → [核对回执](p37-2.jpg) → [写入变体](p37-3.jpg) → [最小必要组合原则](p37-4.jpg) · [编辑本页](../../materials/slidev-v2/components/ChoiceMatrix.vue)

<a id="p38"></a>

### P38　会议室预约中的状态与权限

![P38 并发竞态与条件化幂等](p38-2.jpg)

[权限跃迁与成功](p38-0.jpg) → [并发冲突](p38-1.jpg) → [超时未知与幂等边界](p38-2.jpg) · [编辑本页](../../materials/slidev-v2/components/BookingTransfer.vue)

<a id="p39"></a>

### P39　从业务请求到可核验的结果

![P39 全课知识体系关系与闭环](p39-1.jpg)

[按需组合能力模块](p39-0.jpg) → [追踪评价与迭代闭环](p39-1.jpg) · [编辑本页](../../materials/slidev-v2/components/EvidenceSummary.vue)

---

<a id="resources"></a>

## 课后资源

<a id="p40"></a>

### P40　学习资源与材料出处

![P40 冻结基线 193c70b 资源索引（K09）](p40-0.jpg)

[1280×720 资源索引](p40-0.jpg) · [960×540 核验](960x540/p40-0.jpg) · [编辑本页](../../materials/slidev-v2/components/CourseSources.vue)
