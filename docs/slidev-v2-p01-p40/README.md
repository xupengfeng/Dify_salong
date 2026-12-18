# Dify 与大模型应用开发 · 40 页初稿审阅图册

[下载播放包](../../materials/Dify技术沙龙-P01-P40初稿播放包.zip) · [打开全稿审查记录](../沙龙第四阶段40页初稿整体内容审查.md) · [工程与启动说明](../../materials/slidev-v2/README.md) · [讲者备注](../../materials/slidev-v2/slides.md)

本图册共 40 页、123 个投影画面。每页选一幅代表画面，图下按放映顺序列出全部状态。讲者视图另计。P01–P21 沿用已评审版本，新增内容从 [P22](#p22) 开始。

| 章节 | 页码 | 画面 | 重点 |
| --- | --- | ---: | --- |
| [平台认知](#platform) | P01–P07 | 18 | 任务、应用类型、资源、发布与验收 |
| [核心技术](#model) | P08–P21 | 53 | [模型与编排](#model) · [知识检索](#rag) · [外部调用](#tools) |
| [应用设计](#design) | P22–P24 | 9 | 服务边界、验收用例和架构演进 |
| [实战](#lab) | P25–P35 | 30 | [分段](#p26) · [召回](#p27) · [搭建](#p29) · [引用](#p33) · [交接](#p35) |
| [总结与迁移](#transfer) | P36–P39 | 12 | 工程复盘、[选型矩阵](#p37)、预约冲突与执行回执 |
| [查阅入口](#resources) | P40 | 1 | 官方资料、语料下载、实机记录和图例出处 |

<a id="platform"></a>

## 第一章　Dify 平台认知

<a id="p01"></a>

### P01　课程导览

![P01 封面](p01-0.jpg)

[封面](p01-0.jpg)

<a id="p02"></a>

### P02　从原文提取结构化待办

![P02 纳入与排除](p02-2.jpg)

[字段与规则](p02-0.jpg) → [两项实测输出](p02-1.jpg) → [纳入与排除](p02-2.jpg)

<a id="p03"></a>

### P03　Dify 的平台定位

![P03 平台职责](p03-1.jpg)

[任务分工](p03-0.jpg) → [平台职责](p03-1.jpg)

<a id="p04"></a>

### P04　请求经过哪些能力

![P04 管理与运行](p04-2.jpg)

[应用入口](p04-0.jpg) → [编排与资源](p04-1.jpg) → [管理与运行](p04-2.jpg)

<a id="p05"></a>

### P05　五类应用的选型依据

![P05 五类对照](p05-2.jpg)

[单次与多轮](p05-0.jpg) → [执行方式](p05-1.jpg) → [五类对照](p05-2.jpg)

<a id="p06"></a>

### P06　从资源接入到实际调用

![P06 三类调用](p06-2.jpg)

[工作区与应用](p06-0.jpg) → [应用接口](p06-1.jpg) → [三类调用](p06-2.jpg)

<a id="p07"></a>

### P07　从预览到发布与复测

![P07 定位与复测](p07-2.jpg)

[发布路径](p07-0.jpg) → [核对原文](p07-1.jpg) → [定位与复测](p07-2.jpg)

<a id="model"></a>

## 第二章　模型、上下文与编排

<a id="p08"></a>

### P08　文本编码与自回归生成

![P08 前缀更新](p08-3.jpg)

[切分单位](p08-0.jpg) → [编码器对照](p08-1.jpg) → [分数变概率](p08-2.jpg) → [前缀更新](p08-3.jpg) → [核对事实](p08-4.jpg)

<a id="p09"></a>

### P09　Prompt 中的任务规则与输出约束

![P09 期限缺失](p09-2.jpg)

[指令与变量](p09-0.jpg) → [事项取舍](p09-1.jpg) → [期限缺失](p09-2.jpg)

<a id="p10"></a>

### P10　上下文窗口与本轮消息

![P10 引用检索片段](p10-2.jpg)

[可用资料](p10-0.jpg) → [实际输入](p10-1.jpg) → [引用检索片段](p10-2.jpg)

<a id="p11"></a>

### P11　三类模型分工

![P11 核对适用性](p11-2.jpg)

[三种输出](p11-0.jpg) → [对应输入](p11-1.jpg) → [核对适用性](p11-2.jpg)

<a id="p12"></a>

### P12　Workflow 的控制流和数据流

![P12 变量来源](p12-1.jpg)

[执行顺序](p12-0.jpg) → [变量来源](p12-1.jpg) → [误回原文](p12-2.jpg) → [绑定核查](p12-3.jpg)

<a id="p13"></a>

### P13　多轮追问与条件更新

![P13 更新预约状态](p13-3.jpg)

[单句追问](p13-0.jpg) → [未知条件](p13-1.jpg) → [恢复历史](p13-2.jpg) → [更新预约状态](p13-3.jpg)

<a id="rag"></a>

## 第二章　知识与检索

<a id="p14"></a>

### P14　知识利用与 RAG

![P14 原问与证据](p14-2.jpg)

[全文、RAG、微调](p14-0.jpg) → [取回条款](p14-1.jpg) → [原问与证据](p14-2.jpg)

<a id="p15"></a>

### P15　文档清洗与分段

![P15 独立片段](p15-3.jpg)

[孤立原文](p15-0.jpg) → [相邻重叠](p15-1.jpg) → [追溯指代](p15-2.jpg) → [独立片段](p15-3.jpg)

<a id="p16"></a>

### P16　向量与业务条件

![P16 判断适用性](p16-2.jpg)

[等比例几何](p16-0.jpg) → [计算余弦](p16-1.jpg) → [判断适用性](p16-2.jpg)

<a id="p17"></a>

### P17　混合检索的候选集合

![P17 交集](p17-1.jpg)

[双路召回](p17-0.jpg) → [交集](p17-1.jpg) → [合并去重](p17-2.jpg)

<a id="p18"></a>

### P18　重排与节点筛选

![P18 分数阈值](p18-3.jpg)

[两种排序方法](p18-0.jpg) → [得分与名次](p18-1.jpg) → [只限条数](p18-2.jpg) → [分数阈值](p18-3.jpg)

<a id="tools"></a>

## 第二章　工具、Agent 与可靠性

<a id="p19"></a>

### P19　工具调用的请求与执行

![P19 结果回传](p19-3.jpg)

[工具定义](p19-0.jpg) → [模型请求](p19-1.jpg) → [服务执行](p19-2.jpg) → [结果回传](p19-3.jpg) → [写入边界](p19-4.jpg)

<a id="p20"></a>

### P20　Workflow 与 Agent 的决策方式

![P20 动态反馈](p20-2.jpg)

[决策依据](p20-0.jpg) → [预设出口](p20-1.jpg) → [动态反馈](p20-2.jpg) → [停止条件](p20-3.jpg)

<a id="p21"></a>

### P21　运行追踪与回答可靠性

![P21 引用原文](p21-4.jpg)

[执行路径](p21-0.jpg) → [检索句](p21-1.jpg) → [候选](p21-2.jpg) → [模型输入](p21-3.jpg) → [引用原文](p21-4.jpg)

<a id="design"></a>

## 第三章　案例需求与应用设计

<a id="p22"></a>

### P22　服务范围从数据来源和权限确定

![P22 写入边界](p22-1.jpg)

[规则与账户](p22-0.jpg) → [写入边界](p22-1.jpg) · [编辑本页](../../materials/slidev-v2/components/ServiceScope.vue)

<a id="p23"></a>

### P23　把续借条件转成验收用例

![P23 已被预约](p23-2.jpg)

[条件缺失](p23-0.jpg) → [无人预约](p23-1.jpg) → [已被预约](p23-2.jpg) · [编辑本页](../../materials/slidev-v2/components/AcceptanceCases.vue)

<a id="p24"></a>

### P24　从最小 RAG 到完整 Chatflow

![P24 空列表处理](p24-3.jpg)

[四节点](p24-0.jpg) → [业务分流](p24-1.jpg) → [会话改写](p24-2.jpg) → [空列表处理](p24-3.jpg) · [编辑本页](../../materials/slidev-v2/components/AssistantPlan.vue)

<a id="lab"></a>

## 第四章　智能问答助手实战

<a id="p25"></a>

### P25　实验环境与交付目标

![P25 工作区和模型](p25-0.jpg)

[工作区和模型](p25-0.jpg) → [验收证据](p25-1.jpg) · [编辑本页](../../materials/slidev-v2/components/LabStart.vue)

<a id="p26"></a>

### P26　B 库的建库配置与分段结果

![P26 分段预览](p26-1.jpg)

[检索配置](p26-0.jpg) → [分段预览](p26-1.jpg) · [编辑本页](../../materials/slidev-v2/components/BuildLibrary.vue)

<a id="p27"></a>

### P27　三库同题检索与片段完整性

![P27 混合检索对照](p27-1.jpg)

[原表与清洗稿](p27-0.jpg) → [混合检索对照](p27-1.jpg) · [编辑本页](../../materials/slidev-v2/components/CompareLibraries.vue)

<a id="p28"></a>

### P28　两道原题在三种排序配置下的表现

![P28 六次对照](p28-2.jpg)

[测试条件](p28-0.jpg) → [重排结果](p28-1.jpg) → [六次对照](p28-2.jpg) · [编辑本页](../../materials/slidev-v2/components/RankingEvidence.vue)

<a id="p29"></a>

### P29　从空白 Chatflow 搭建最小 RAG

![P29 四节点画布](p29-0.jpg)

[四节点画布](p29-0.jpg) → [变量绑定](p29-1.jpg) → [原问与引用](p29-2.jpg) · [编辑本页](../../materials/slidev-v2/components/MinimalAssistant.vue)

<a id="p30"></a>

### P30　意图分类与三条执行路径

![P30 规则查询](p30-3.jpg)

[分类出口](p30-0.jpg) → [代办请求](p30-1.jpg) → [使用说明](p30-2.jpg) → [规则查询](p30-3.jpg) · [编辑本页](../../materials/slidev-v2/components/IntentRouting.vue)

<a id="p31"></a>

### P31　多轮追问中的查询改写

![P31 排名与回答](p31-3.jpg)

[首次偏差](p31-0.jpg) → [修订后](p31-1.jpg) → [加入历史](p31-2.jpg) → [排名与回答](p31-3.jpg) · [讲者窗口](p31-presenter.jpg) · [编辑本页](../../materials/slidev-v2/components/RewriteHistory.vue)

<a id="p32"></a>

### P32　判空与条款适用性

![P32 有片段但不适用](p32-2.jpg)

[正常召回](p32-0.jpg) → [空列表](p32-1.jpg) → [有片段但不适用](p32-2.jpg) · [编辑本页](../../materials/slidev-v2/components/EvidenceGates.vue)

<a id="p33"></a>

### P33　同一轮回答的两处原文依据

![P33 核对日期](p33-1.jpg)

[申请入口](p33-0.jpg) → [核对日期](p33-1.jpg) · [编辑本页](../../materials/slidev-v2/components/CrossReference.vue)

<a id="p34"></a>

### P34　边界测试与故障定位

![P34 代办请求](p34-1.jpg)

[缺少条件](p34-0.jpg) → [代办请求](p34-1.jpg) → [资料缺口与接口失败](p34-2.jpg) · [编辑本页](../../materials/slidev-v2/components/BoundaryChecks.vue)

<a id="p35"></a>

### P35　从本机预览到应用交接

![P35 导出与复现](p35-1.jpg)

[预览与历史发布](p35-0.jpg) → [导出与复现](p35-1.jpg) · [编辑本页](../../materials/slidev-v2/components/AppHandoff.vue)

<a id="transfer"></a>

## 第五章　技术总结与场景迁移

<a id="p36"></a>

### P36　从运行现象确定优化顺序

![P36 排序与适用性](p36-1.jpg)

[输入与语料](p36-0.jpg) → [排序与适用性](p36-1.jpg) · [编辑本页](../../materials/slidev-v2/components/ReliabilityReview.vue)

<a id="p37"></a>

### P37　AI 应用技术方案选型

![P37 完整矩阵](p37-4.jpg)

[横读待办](p37-0.jpg) → [比较权限](p37-1.jpg) → [核对回执](p37-2.jpg) → [写入变体](p37-3.jpg) → [完整矩阵](p37-4.jpg) · [编辑本页](../../materials/slidev-v2/components/ChoiceMatrix.vue)

<a id="p38"></a>

### P38　会议室预约中的状态与权限

![P38 结果未知](p38-2.jpg)

[读取与确认](p38-0.jpg) → [提交冲突](p38-1.jpg) → [结果未知](p38-2.jpg) · [编辑本页](../../materials/slidev-v2/components/BookingTransfer.vue)

<a id="p39"></a>

### P39　从业务请求到可核验的结果

![P39 执行与回执](p39-1.jpg)

[规则与入口](p39-0.jpg) → [执行与回执](p39-1.jpg) · [编辑本页](../../materials/slidev-v2/components/EvidenceSummary.vue)

<a id="resources"></a>

## 课后资源

<a id="p40"></a>

### P40　学习资源与材料出处

![P40 资源索引](p40-0.jpg)

[资源索引](p40-0.jpg) · [编辑本页](../../materials/slidev-v2/components/CourseSources.vue)
