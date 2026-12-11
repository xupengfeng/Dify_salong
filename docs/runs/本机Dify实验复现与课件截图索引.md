# 本机 Dify 实验复现与课件截图索引

本次通过内置浏览器访问本机 Dify，使用现有的 P07 Workflow、借阅问答完整流程、缺项副本、DSL 导入副本及四个知识库。课件可同时使用本次新运行、工作室留存的历史记录和此前上传的原始页面截图。文中时间沿用 Dify 页面显示。

## 选图

| 页码 | 推荐素材 | 对应事实和来源 |
|---|---|---|
| P04、P06 | [工作室](../../materials/slidev/captures/p04-studio.jpg) · [模型供应商](../../materials/slidev/captures/06.jpg) | 本次实机截取。OpenAI-API-compatible 插件显示为 0.0.87，模型列表中同时可见 LLM、Embedding 和 Rerank。 |
| P07–P08 | [原生完整画布](../../materials/slidev/captures/p07-canvas.png) · [输入](../../materials/slidev/captures/p07-meeting-notes.jpg) · [本次输出](../../materials/slidev/captures/p07-run-result.jpg) · [LLM 配置](../../materials/slidev/captures/p08-prompt.jpg) | 使用原会议样例重新运行。小林负责整理借阅指南，周五前完成；小周检查投影设备，期限未明确。尚在讨论的签到事项没有进入待办。本次运行详情显示 3 步、1.512 秒、412 tokens。 |
| P12–P13 | [发布端展开引用](../../materials/slidev/captures/12.png) · [完整 Chatflow](../../materials/slidev/captures/13.png) | P12 取自原发布端跨段用例。P13 是本次由 Dify「整个工作流」导出的全幅 PNG，可放大观察三类出口、查询改写、检索判空和回复节点。 |
| P15–P16 | [A 库原表](../../materials/slidev/captures/15.jpg) · [B 库清洗稿](../../materials/slidev/captures/16.jpg) | 本次实机文档分段。A 库可见表头单列为一个片段，表一第 2 行仍写“同上”。B 库在目标片段内写全服务对象、状态、办理方式与原文位置。 |
| P17 | [A](../../materials/slidev/captures/17-a.jpg) · [A′](../../materials/slidev/captures/p17-a-prime.jpg) · [B](../../materials/slidev/captures/17-b.jpg) | 本次用同一句未到期、无人预约的问题分别复现。A 首位 Chunk-07，0.81；A′ 首位 Chunk-03，0.81；B 首位 Chunk-03，0.73。课堂应比较片段能否独立说明适用条件。 |
| P19–P21 | [问题分类器](../../materials/slidev/captures/p19-classifier.jpg) · [原无历史查询](../../materials/slidev/captures/p20-new-session.png) · [原有历史查询](../../materials/slidev/captures/p20-with-history.png) · [本次检索输入](../../materials/slidev/captures/20.jpg) · [本次输出](../../materials/slidev/captures/21.jpg) | 对照图取自原始运行。完整流程重新跑了两轮；本轮检索输入为“普通图书还没到期但已被预约时，在哪里续借？”，回复给出“无法续借，请按原到期日归还”，依据表一第 3 行。 |
| P22–P23 | [实际空列表](../../materials/slidev/captures/22.jpg) · [当时阈值](../../materials/slidev/captures/p22-threshold.jpg) · [回答模型上下文绑定](../../materials/slidev/captures/23.jpg) | 本次缺项副本运行显示知识检索成功并返回 `result: []`，进入固定回复。缺项库召回测试面板当时显示 Top K 3、阈值 0.99。P23 来自正式应用配置。 |
| P24 | [原发布回答](../../materials/slidev/captures/24-answer.png) · [原展开片段](../../materials/slidev/captures/p24-expanded.png) · [同次后台对话详情](../../materials/slidev/captures/24-log.jpg) | 已有会话「续借申请与到期日核对」，创建于 20:45:39。第一节表一第 2 行支持申请入口，第二节支持核对到期日。前两图为用户原图的局部，后台图为本次回看同次会话的截图。 |
| P25 | [三类边界回复](../../materials/slidev/captures/25-reply.png) · [非空与空列表的实际路径](../../materials/slidev/captures/25-log.png) · [缺项库召回原片段](../../materials/slidev/captures/p25-limited-record.png) · [条件缺失时的追问](../../materials/slidev/captures/p25-clarification.png) | 前两张是附标签的实机图拼版，分栏对应不同运行。20:21 的原缺项用例走回答 LLM，指出已有资料只覆盖逾期；本次空列表复现走直接回复 4；代办请求来自原发布端会话。 |
| P26 | [发布、导出入口与 DSL 复现](../../materials/slidev/captures/26.png) · [本次副本回复](../../materials/slidev/captures/p26-dsl-result.jpg) · [原副本展开引用](../../materials/slidev/captures/p26-dsl-citation.png) | 编排页面显示复现副本，应用菜单提供导出与导入。本次运行使用已导入的同工作区副本；原导入验证和展开引用来自用户此前操作。本次没有新建第二份导入应用。 |
| P27 | [本次发布端回答](../../materials/slidev/captures/27-app.jpg) · [同次后台日志](../../materials/slidev/captures/27-log.jpg) | 新会话「普通图书续借申请与到期日查询」。前后端逐项对应同一跨段问答；这组图应配对使用。 |
| P28–P29 | [401 与恢复后的实测对照](../../materials/slidev/captures/28.png) · [代办回复](../../materials/slidev/captures/29.png) · [代办后台记录](../../materials/slidev/captures/p29-published-log.jpg) | 故障图由用户此前的实际错误与恢复后的 B 库截图裁切拼成，故障未重演。原代办会话「续借这本普通图书」创建于 20:47:48。 |
| P30–P31 | [交付验收图](../../materials/slidev/captures/31.png) | P31 使用服务状态、发布端日志和权限边界回复拼版。P30 的日历授权与业务写入属于迁移设计，后续用设计图表达。 |

## Rerank、权重与问法实验

以下均为本次从 B 库「召回测试」运行。两条原题分别为“普通图书尚未到期但已被预约时，应到哪里续借？”和“普通图书还没到期，也没人预约，我在哪里续借？”。前者的适用片段是 Chunk-04，后者是 Chunk-03。

| 召回测试配置 | 已被预约 | 无人预约 |
|---|---|---|
| [语义 0.7、关键词 0.3](../../materials/slidev/captures/p17-semantic-settings.jpg) | [第 2，0.70](../../materials/slidev/captures/p17-semantic-reserved.jpg) | [第 1，0.73](../../materials/slidev/captures/17-b.jpg) |
| [语义 0.3、关键词 0.7](../../materials/slidev/captures/p17-keyword-settings.jpg) | [第 2，0.60](../../materials/slidev/captures/p17-keyword-reserved.jpg) | [第 1，0.62](../../materials/slidev/captures/p17-keyword-free.jpg) |
| [bge-reranker-v2-m3，Top K 3，阈值关闭](../../materials/slidev/captures/p17-rerank-settings.jpg) | [第 2，0.90](../../materials/slidev/captures/p17-rerank-reserved.jpg) | [第 1，0.99](../../materials/slidev/captures/p17-rerank-free.jpg) |

在偏语义设置下，将“应到哪里续借？”改为“还能续借吗？”，前两条在界面上均显示 0.72，Chunk-04 依然排第 2。仅就以上两条问题，三种排序设置的 Top 1 均为 1/2，Top 3 均为 2/2。排序方法不同，分数按各自界面值分别记录。[资格问法结果](../../materials/slidev/captures/p17-semantic-eligibility.jpg)

## 后续工作

1. **课件图表。** 先做 P02/P03 的角色和架构图、P07 的输入输出转换图、P09 的离线入库与在线问答图及 P13 路由图。保留截图原图，投影时围绕每页要解释的节点或条款取局部。
2. **实验教学页。** P17 并排放 A/B 原文，重排实验选“已被预约”题展示首位错配；P20 对照有无历史；P22/P25 分别说明空结果与条款不适用；P24/P27 成对放用户回答和同次日志。
3. **本机课件交付。** 图表修订后再构建 Slidev，逐页看投影字号、裁切和讲者备注，更新离线包。本次交付范围为截图和索引。
4. **课堂终验。** 在远程共享环境重新绑定模型、知识库和人员权限，用普通成员身份跑 40 分钟实操及 100 分钟整体预演，按实际耗时定稿四套教学材料。
