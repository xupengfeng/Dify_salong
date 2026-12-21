# Dify_salong

Dify 技术沙龙的实施与复现记录。入门课使用虚构的校园图书馆借阅指南，演示知识库、Chatflow 与引用验收。仓库同时保留原航空制造场景的研究方案。

**当前 40 页课件（4.7 动画播放与三件套交付 A01–A07 验收完成，待终审进入第五阶段）**　[最新构建源码（725541d）](https://github.com/xupengfeng/Dify_salong/tree/725541dfd388992a9b5adb9e9983ea6ee5a1497f/materials/slidev-v2) · [A01–A07 播放与交付验收报告](docs/slidev-v2-4.7-playback/README.md) · [下载 Slidev 候选离线包 ZIP](materials/Dify技术沙龙-P01-P40-4.7全稿精修候选播放包.zip) · [下载 124 页分步 PPTX](materials/Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx) · [下载 40 页完整 PPTX](materials/Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx) · [全稿页面排版专项验收与 248 态图册](docs/slidev-v2-4.7-layout/README.md) · [全稿排版评审与动画播放实施方案](docs/沙龙第四阶段4.7全稿排版评审与动画播放实施方案.md) · [绘图收尾评审与全稿排版播放实施方案](docs/沙龙第四阶段4.7技术绘图收尾评审与全稿排版播放实施方案.md) · [G5 修正与 G6 验收](docs/slidev-v2-4.7-g6/README.md) · [G4 修正与 G5 验收](docs/slidev-v2-4.7-g5/README.md) · [G3 修正与 G4 验收](docs/slidev-v2-4.7-g4/README.md) · [G2 修正与 G3 验收](docs/slidev-v2-4.7-g3/README.md) · [G2 精修与验收](docs/slidev-v2-4.7-g2/README.md) · [G1 重绘与验收](docs/slidev-v2-4.7-g1/README.md) · [文字专项渲染与验收](docs/slidev-v2-4.7-text-polish/README.md)

**知识内容修订版（25cb91b）**　[下载知识修订版播放包](materials/Dify技术沙龙-P01-P40知识内容修订版播放包.zip) · [124 态审阅图册](docs/slidev-v2-4.7-knowledge-review/README.md)。本包早于文字、技术绘图与页面排版专项，不是最新源稿的重新构建版。

**P01–P40 全稿初稿（历史）**　[下载连续播放包](materials/Dify技术沙龙-P01-P40初稿播放包.zip) · [40 页审阅图册](docs/slidev-v2-p01-p40/README.md) · [全稿自查与证据索引](docs/沙龙第四阶段40页初稿整体内容审查.md) · [可编辑工程](materials/slidev-v2/README.md)

**原版 35 页课堂材料**　[离线播放包](materials/Dify技术沙龙-Slidev本地播放包.zip) · [Slidev 源稿与启动说明](materials/slidev/README.md) · [逐页大纲](materials/Dify技术沙龙逐页Slides大纲.md) · [借阅指南实验文件](materials/slidev/public/library/)

GitHub 仓库：[xupengfeng/Dify_salong](https://github.com/xupengfeng/Dify_salong)（公开仓库，默认分支 `main`）。

项目面向课题组研发人员，通过知识库数据治理、检索对照和工作流编排，训练研发工程能力、业务分析师（BA）的数据与流程建模能力，以及产品经理（PM）的需求边界和交付闭环意识。完整目标与阶段提示词见[原始实施方案](dify.md)。

## 当前状态

已归档本机 Dify 1.18.0 的最小 Workflow、L1 借阅语料建库、A/A′/B 检索对照、独立缺项库、完整 Chatflow、正反例、发布端引用与同工作区 DSL 副本验证记录。实测模型包括 `deepseek-flash`、`BAAI/bge-m3`、`bge-reranker-v2-m3`；模型供应商插件记录为 0.0.87。详见[本机实测与截图索引](docs/runs/本机Dify实验复现与课件截图索引.md)。远程共享环境与普通成员限时预演尚待实施，不将本机结果外推为多人课堂验收。

提交 [22514ed](https://github.com/xupengfeng/Dify_salong/commit/22514ed8e94fc8b29b9ddabbe1aa48f1a35e6061) 保留 35 页实测课件、56 张实验素材、逐页大纲及离线包，作为新一轮课程重构的基线。2026-10-31 的无 Rerank 选型与基础部署待办是历史记录，见[本机部署记录](docs/runs/2026-10-31-local-deployment.md)，不代表当前实测范围。

原航空工艺方案与合成数据仍属历史设计/拓展参考，不作为本次图书馆课程必做实验，也不能作为真实生产的受控工艺依据。

## 当前课堂筹备执行顺序

本机实验与实测课件已形成归档，已完成**课程知识体系与教学叙事重构**：先确立系统性 Dify 介绍及 AI 应用原理，再通过借阅助手实验实践，最后进行场景迁移。主讲 Slides 与详细实验指导资料分离。

- [课程体系重构与逐页优化规划](docs/沙龙课程体系重构与逐页优化规划.md)：当前优先路线；课程大纲、内容调研、逐页设计、视觉审核及最终交付。
- [实验实施与 Slides 图表专项优化规划](docs/实验实施与Slides图表专项优化规划.md)：前轮规划及原版参考案例，保留为实验与绘图依据；其中待办状态、旧页码及模型方案以最新实测记录和新版大纲为准。

第一阶段已确认[新版课程大纲](docs/沙龙课程知识体系与新版逐页大纲.md)，按五章、40 页、100 分钟（含 40 分钟实操）规划。第二阶段[知识调研](docs/沙龙核心技术知识调研.md)及[证据台账](docs/沙龙核心技术证据与来源台账.md)已通过内容与深度评审，按十项技术及教学表达约束进入第三阶段。

第三阶段 40 页[书面内容审查](docs/沙龙第三阶段整体内容验收.md)已通过，保留 [3dbe5f5](https://github.com/xupengfeng/Dify_salong/commit/3dbe5f5d79bdf75fb9824f555dbe32e502b34202) 为书面基线。[f7c61c4](https://github.com/xupengfeng/Dify_salong/commit/f7c61c46f52259b5dd8e54c33090cd7413073a09) 已将实测结论回填到 P24、P29–P36、P40，页码和课时不变。可直接查阅 [P37 技术方案选型矩阵](docs/沙龙第三阶段第五章与资源索引教学内容设计稿.md#p37)和 [P40 学习资源](docs/沙龙第三阶段第五章与资源索引教学内容设计稿.md#p40)。

[P29–P34 本机预览实测](docs/runs/2026-12-15-p29-p34/README.md)已完成四节点独立搭建与同次引用核对，逐步验证 7、8、10 节点，保留 16 次运行和修订前后的查询对照。普通成员操作、40 分钟实操、100 分钟全场与 P35 交接仍待验收。

[4.1 视觉案例调研](docs/沙龙第四阶段4.1技术演讲视觉案例调研.md)、[4.2 视觉规范](docs/沙龙第四阶段4.2整体视觉规范V1.0.md#vs)和[4.3 第一章](docs/沙龙第四阶段4.3第一章试制与播放审核.md)已通过评审，保留[修订后的第一章独立包](materials/Dify技术沙龙-第一章Slidev试制版.zip)。4.4 前两批 P08–P18 通过评审，C01–C10 已完成。第三批 P19–P21 与[第二章视觉与知识衔接检查](docs/沙龙第四阶段4.4第二章视觉与知识衔接评审.md)已通过本阶段评审。[P01–P21](docs/slidev-v2-p01-p21/README.md) 沿用已审版本。第三至五章和资源页已接入，形成 40 页、123 个投影画面的完整初稿。可直接查看[案例设计](docs/slidev-v2-p01-p40/README.md#design)、[实战界面](docs/slidev-v2-p01-p40/README.md#lab)与[技术选型和场景迁移](docs/slidev-v2-p01-p40/README.md#transfer)。完整初稿已通过阶段评审，以 [3e9efe4](https://github.com/xupengfeng/Dify_salong/commit/3e9efe47191975802884dcf8e68daafb7fd1619f) 为初稿基线。[P23 布局修复](docs/slidev-v2-p23-fix/README.md)已通过评审，A/B/C/D 批共 31 页知识修订与 K01–K09 技术约束已完成，形成 [25cb91b](https://github.com/xupengfeng/Dify_salong/commit/25cb91b9a6b62f387acb23fcca87dc8ef269a010) [知识内容修订版](docs/slidev-v2-4.7-knowledge-review/README.md)。全稿[文字表达专项](docs/slidev-v2-4.7-text-polish/README.md)评审通过，以 [478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f) 冻结知识与文字主干，当前 40 页、84 次揭示、124 个状态。按[文字专项评审与技术绘图实施方案](docs/沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md)执行 G1–G6。[G1 绘图验收](docs/slidev-v2-4.7-g1/README.md)（[5906540](https://github.com/xupengfeng/Dify_salong/commit/5906540e0558778c32e013f6c2b7df83b4c2b5f2)）已完成 P39/P24 重绘并通过方向评审。已按[G1 评审与 G2 实施方案](docs/沙龙第四阶段4.7G1绘图评审与G2实施方案.md)落实 G1-R01–R06 局部修订并完成 [G2 四页精修与验收](docs/slidev-v2-4.7-g2/README.md)（[0cc0e06](https://github.com/xupengfeng/Dify_salong/commit/0cc0e06296ce146487e055110f77ac54ed43baf1)，P04、P06、P08、P10）；G1-R01–R06 已关闭，G2 通过评审。现已按[G2 绘图评审与 G3 实施方案](docs/沙龙第四阶段4.7G2绘图评审与G3实施方案.md)落实 G2-R01–R04 局部修正并完成 [G3 五页连续 RAG 原理图与验收](docs/slidev-v2-4.7-g3/README.md)（[6942622](https://github.com/xupengfeng/Dify_salong/commit/6942622a8e256be93c6e9fbed79d54d47e9a7d42)，P14–P18，同步落实 T01/T02）；G2-R01–R04 已复核关闭，G3 通过阶段评审。现已按[G3 绘图评审与 G4 实施方案](docs/沙龙第四阶段4.7G3绘图评审与G4实施方案.md)落实 G3-R01–R04 局部修正并完成 [G4 四页时序、决策、追踪与状态演进精修与验收](docs/slidev-v2-4.7-g4/README.md)（[f46059f](https://github.com/xupengfeng/Dify_salong/commit/f46059fd54a2c08dc1d451b44a0982d5d4614c1d)，P19–P21、P38，累计完成重点图形 15/23 页，65.2%）；G3-R01–R04 已复核关闭，G4 已通过阶段评审。现已按[G4 绘图评审与 G5 实施方案](docs/沙龙第四阶段4.7G4绘图评审与G5实施方案.md)落实 G4-R01–R04 局部修正并完成 [G5 八页实验证据图与验收](docs/slidev-v2-4.7-g5/README.md)（[f906f6f](https://github.com/xupengfeng/Dify_salong/commit/f906f6fd63612aced8bb2e97f2bbd65e052cac14)，P27–P34，同步落实 T04/T05，累计完成重点图形 23/23 页，100%）；G4-R01–R04、T04/T05 已复核关闭，G5 已通过阶段评审；现已按[G5 绘图评审与 G6 实施方案](docs/沙龙第四阶段4.7G5绘图评审与G6实施方案.md)落实 G5-R01–R03 局部修正并完成 [G6 十七页常规核查与验收](docs/slidev-v2-4.7-g6/README.md)（[eccfcc5](https://github.com/xupengfeng/Dify_salong/commit/eccfcc575ca899645edd11a177d14812b8f42f34)，45 态常规核查含 T03，累计覆盖全稿 40/40 页）；G5-R01–R03、T03 已复核关闭，T01–T05 全部落实，G6 通过阶段评审，4.7 技术绘图专项正式关闭。按[绘图收尾评审与全稿排版播放实施方案](docs/沙龙第四阶段4.7技术绘图收尾评审与全稿排版播放实施方案.md)已完成[全稿页面排版专项 L01–L08 与 248 态双分辨率验收](docs/slidev-v2-4.7-layout/README.md)（[4c17b60](https://github.com/xupengfeng/Dify_salong/commit/4c17b60accb6f451e590f41cbd8d711a4b545879)，修改 23 个 Vue 组件与 `slides.md` P40 备注、保留 17 个组件，全稿维持 40 页/84 次揭示/124 态），L01–L08 已通过评审，排版主体冻结。按[全稿排版评审与动画播放实施方案](docs/沙龙第四阶段4.7全稿排版评审与动画播放实施方案.md)已完成 [A01–A07 动画播放与三件套交付验收](docs/slidev-v2-4.7-playback/README.md)：A01 入场落实 `A01-R01` 恢复 P33 精确按钮名“申请续借”并以 [725541d](https://github.com/xupengfeng/Dify_salong/commit/725541dfd388992a9b5adb9e9983ea6ee5a1497f) 固定统一构建基线，完成连续正反向 246 次状态转移、9 路由刷新恢复、40 页投影/讲者双窗同步与防泄露、中文空格目录断网与 P40 三份 L1 实点下载及 18 外链核验，并同源产出[Slidev 候选离线播放包](materials/Dify技术沙龙-P01-P40-4.7全稿精修候选播放包.zip)、[124 页分步 PPTX](materials/Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx)与[40 页完整 PPTX](materials/Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx)（已通过 OOXML 审计与本机 Microsoft PowerPoint 16.0 实机检验）。真实教室后排投影、目标电脑离线双屏、普通成员权限、WPS 兼容、真人预演及实验交接仍留待第五阶段终验。原 35 页工程与历次历史播放包保留。

**后续归档约定**　依据用户 2026-12-19 确认，本项目每轮修订建议、评审结论和实施方案默认归档、提交并推送至本仓库 main，核验远端及变更范围，不再等待重复的归档指令；具体约束见[G1 评审与 G2 实施方案](docs/沙龙第四阶段4.7G1绘图评审与G2实施方案.md)第六节。只归档方案不等同于实施源码修改；远端 README 单独维护，不混入本地环境/部署信息。

## 原始六阶段路线与成果（历史规划）

下表保留原方案方法与当时模型约束，不作为当前实验进度表。

| 阶段 | 主要工作 | 后续应保存的成果 |
| --- | --- | --- |
| 0：环境与模型 | 先在本机部署固定版本并接入 LLM、Embedding（平台无 Rerank），完成最小验证；远程共享环境待本机实验顺利结束后搭建 | 本机部署方案、版本与资源记录、脱敏配置、模型接入记录；后续远程复现与迁移说明 |
| 1：语料治理 | 构建原始合成语料，清洗表格并设计分段 | 原始与清洗语料、转换脚本、数据说明与文件哈希 |
| 2：检索对照 | 比较知识库 A 与 B 的召回效果 | 全部参数、黄金题及依据、实际召回结果、截图与失败案例 |
| 3：问答编排 | 实现意图分类、术语改写、检索、判空、生成与兜底 | 工作流 DSL、节点提示词、变量绑定与导入说明 |
| 4：调试与边界 | 运行正向多跳问题和越界需求案例 | 节点追踪、真实输出、分值、延迟、Token、需求判别矩阵 |
| 5：材料与预演 | 用实测成果制作课程材料，完成成员视角预演 | 四套材料、DSL 备份、预演记录与实际用时 |

最终四套交付材料为《原理介绍》《技术逻辑与实现过程》《实验课程资料》《巩固练习材料》。

## 文档入口

- [4.7 动画播放与三件套交付验收报告（A01–A07）](docs/slidev-v2-4.7-playback/README.md)：最新验收记录，含 `A01-R01`（`725541d`）、246 次双向状态转移台账、40 页双窗同步图册、断网新目录/L1 下载/18 外链核验、OOXML 与 Microsoft PowerPoint 16.0 实机测试及第五阶段待验清单。
- [4.7 全稿排版评审与动画播放实施方案](docs/沙龙第四阶段4.7全稿排版评审与动画播放实施方案.md)：执行依据，含 L01–L08 关闭、A01-R01、A01–A07 播放验收及第五节 PowerPoint 交付细则。
- [4.7 技术绘图收尾评审与全稿排版播放实施方案](docs/沙龙第四阶段4.7技术绘图收尾评审与全稿排版播放实施方案.md)：前序执行依据，含 G6 关闭决定、L01–L08 排版与 A01–A07 播放验收。
- [4.7 G5 绘图评审与 G6 实施方案](docs/沙龙第四阶段4.7G5绘图评审与G6实施方案.md)：前序执行依据，含反馈摘要纠偏、G4 修正及 T04/T05 关闭、G5-R01–R03 与 G6 逐页核查清单。
- [4.7 G4 绘图评审与 G5 实施方案](docs/沙龙第四阶段4.7G4绘图评审与G5实施方案.md)：前序执行依据，含 G3 修正复核关闭、G4-R01–R04 及 P27–P34 实验证据图实施要求。
- [4.7 G3 绘图评审与 G4 实施方案](docs/沙龙第四阶段4.7G3绘图评审与G4实施方案.md)：前序执行依据，含 G2 修正关闭、G3-R01–R04、P19–P21/P38 的时序、决策、追踪与状态演进。
- [4.7 G2 绘图评审与 G3 实施方案](docs/沙龙第四阶段4.7G2绘图评审与G3实施方案.md)：当前执行依据，含 G1 关闭、G2-R01–R04、P14–P18 五页连续原理图与 T01/T02。
- [4.7 G1 绘图评审与 G2 实施方案](docs/沙龙第四阶段4.7G1绘图评审与G2实施方案.md)：已完成的 G1/G2 实施依据及持续有效的 AI 协同绘图与默认归档约定。
- [全稿页面排版专项（L01–L08）与 248 态验收](docs/slidev-v2-4.7-layout/README.md) · [G5 局部修正与 G6 常规核查验收](docs/slidev-v2-4.7-g6/README.md) · [G4 局部修正与 G5 实验证据图验收](docs/slidev-v2-4.7-g5/README.md) · [G3 局部修正与 G4 四页技术原理图验收](docs/slidev-v2-4.7-g4/README.md) · [G2 局部修正与 G3 连续 RAG 原理图验收](docs/slidev-v2-4.7-g3/README.md) · [G1 局部修订与 G2 精修验收](docs/slidev-v2-4.7-g2/README.md) · [G1 重绘与验收](docs/slidev-v2-4.7-g1/README.md) · [七枚 AI 视觉资产](materials/slidev-v2/public/art/)
- [4.7 文字专项评审与技术绘图实施方案](docs/沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md)：技术绘图总方案，含五项措辞微调、23 页重点图形任务、17 页常规检查及 G1–G6 验收顺序。
- [全稿文字表达专项验收](docs/slidev-v2-4.7-text-polish/README.md) · [知识修订版全稿图册](docs/slidev-v2-4.7-knowledge-review/README.md) · [A 批](docs/slidev-v2-4.7-batch-a/README.md) · [B 批](docs/slidev-v2-4.7-batch-b/README.md) · [C 批](docs/slidev-v2-4.7-batch-c/README.md)
- [4.7 知识专项评审与分批修订实施方案](docs/沙龙第四阶段4.7知识专项评审与分批修订实施方案.md)：已完成的知识专项实施依据，含 P23 P0 关闭、40 页台账评审、技术约束及分批任务。
- [40 页知识内容专项审查与修订台账](docs/沙龙第四阶段4.7知识内容专项审查与修订台账.md) · [P23 修复验收](docs/slidev-v2-p23-fix/README.md)
- [4.7 全稿评审与集中精修实施规划](docs/沙龙第四阶段4.7全稿评审与集中精修实施规划.md)：4.7 总体实施依据，含初稿独立评审、逐页建议与五项精修优先级。
- [全稿优先制作与集中精修规划](docs/沙龙第四阶段全稿优先制作与集中精修规划.md) · [初稿核查及后续精修清单](docs/沙龙第四阶段40页初稿整体内容审查.md#next) · [两章阶段播放包](materials/Dify技术沙龙-P01-P21播放包.zip)
- [4.4 第三批逐页实样与审核](docs/沙龙第四阶段4.4第三批P19-P21制作与播放审核.md) · [4.4 第二批](docs/沙龙第四阶段4.4第二批P14-P18制作与播放审核.md) · [4.4 第一批](docs/沙龙第四阶段4.4第一批P08-P13制作与播放审核.md) · [4.3 第一章](docs/沙龙第四阶段4.3第一章试制与播放审核.md)
- [4.2 整体视觉规范 V1.0](docs/沙龙第四阶段4.2整体视觉规范V1.0.md) · [四页预览及复核记录](docs/visual-spec-v1/README.md) · [下载后打开交互试样](docs/visual-spec-v1/index.html)
- [第四阶段 4.1 调研与逐页选例](docs/沙龙第四阶段4.1技术演讲视觉案例调研.md) · [13 套原版课件](docs/视觉案例库/整页课件与章节节奏.md) · [技术图例 R13–R21](docs/视觉案例库/技术图例补充索引.md)
- [P29–P34 递进实验与计时](docs/runs/2026-12-15-p29-p34/README.md) · [16 次脱敏运行](docs/runs/2026-12-15-p29-p34/runs.json)
- [第三阶段整体内容验收](docs/沙龙第三阶段整体内容验收.md)，含逐页教学与视觉任务、两档离线试读、实验与来源核对及待验清单。
- [第三阶段第五章与课后资源](docs/沙龙第三阶段第五章与资源索引教学内容设计稿.md)，含 P36–P40 工程决策、方案选型、会议室迁移练习和资料入口。
- [第三阶段第四章教学内容设计稿](docs/沙龙第三阶段第四章教学内容设计稿.md)：P25–P35 的实验任务、讲者对照、证据与验收范围。
- [第三阶段第三章教学内容设计稿](docs/沙龙第三阶段第三章教学内容设计稿.md)：P22–P24 从服务范围和验收条件推导最小 RAG 与完整 Chatflow。
- [第三阶段第二章教学内容设计稿](docs/沙龙第三阶段第二章教学内容设计稿.md)：P08–P21 的投影正文、口述稿、课堂核对与证据来源。
- [第二阶段评审及第三阶段第一章设计稿](docs/沙龙第二阶段评审及第三阶段第一章设计稿.md)：已确认的知识深度、十项表达约束、第一章 P01–P07 内容稿及后续待验证事项。
- [沙龙核心技术知识调研](docs/沙龙核心技术知识调研.md)：六个模块的核心原理与讲解边界。
- [沙龙核心技术证据与来源台账](docs/沙龙核心技术证据与来源台账.md)：固定源码、实测记录、R01–R12 图例及证据限制。
- [沙龙课程知识体系与新版逐页大纲（讨论稿 V1.0）](docs/沙龙课程知识体系与新版逐页大纲.md)：第一阶段已确认的大纲，40 页课程设计、时间预算与旧页迁移。
- [沙龙课程体系重构与逐页优化规划](docs/沙龙课程体系重构与逐页优化规划.md)：当前课程重构方向、五阶段路线与验收要求。
- [本机实测与截图索引](docs/runs/本机Dify实验复现与课件截图索引.md)：当前实测依据及旧素材编号。
- [实验实施与 Slides 图表专项优化规划](docs/实验实施与Slides图表专项优化规划.md)：当前课堂实验优先顺序、素材同步采集、逐页依赖与原版案例索引。
- [原始实施方案](dify.md)：保留原方案内容，作为后续实施的来源。
- [方案分析与待确认事项](docs/plan-review.md)：记录实施前需要明确的文本缺口和证据边界。
- [本机环境审核与部署方案](docs/local-environment-and-deployment-plan.md)：保留部署前的只读审核、本机先行路径及后续远程重建方案；执行结果另见运行记录。
- [阶段零部署配置](deploy/README.md)：Dify 1.18.0 本机 `.env` 生成脚本、仅本机端口 override、模型连通性脚本及操作步骤。
- [本机部署执行记录](docs/runs/2026-10-31-local-deployment.md)：实际版本、完整镜像清单、基础服务及管理员状态，以及模型和最小验收的待办边界。
- [复现记录模板](docs/reproduction-template.md)：每阶段、每次关键实验复制后填写；占位字段不算完成记录。

## 后续目录约定

以下目录随相应阶段开始和真实成果产生时创建，当前不建立占位目录。

| 建议目录 | 用途 |
| --- | --- |
| `deploy/` | 部署、巡检脚本及不含密钥的配置样例 |
| `data/synthetic/` | 明确标注为教学合成数据的语料、清洗脚本与数据说明 |
| `workflows/` | Dify DSL、节点提示词、变量与环境替换说明 |
| `experiments/` | 复现记录、测试题、实际结果、截图与脱敏追踪证据 |
| `materials/` | 四套沙龙材料及预演记录 |

后续按阶段提交代码、文档与可复现证据，提交说明写明完成内容及验证范围。固定软件、模型、插件和语料版本，并区分预期效果、实际结果与尚未验证的结论。API Key、密码、真实 `.env` 与敏感运行数据不得提交；配置以脱敏样例保留。

**最终交付补充（用户 2026-12-20 确认 · 已按 A05–A07 同源交付）**　除[Slidev 候选离线播放包 ZIP](materials/Dify技术沙龙-P01-P40-4.7全稿精修候选播放包.zip)（`2.288 MB`，SHA-256 `c479371d8fa235b9f40517a49037160845e01baf6a1c3a6764da298c9f3cb609`）外，已基于同一构建源码 `725541d` 按[全稿排版评审与动画播放实施方案第五节](docs/沙龙第四阶段4.7全稿排版评审与动画播放实施方案.md#五用户补充的-powerpoint-转换版最终交付要求2026-12-20)产出并验收两份标准 16:9 `.pptx`（`1920×1080` 无损 PNG 静态保真转换，含分段/完整讲者备注与 P40 18 条原生超链接，不替代交互播放）：[PowerPoint 124 页分步演示版](materials/Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx)（`37.601 MB`，SHA-256 `ea2ca91ce8101363917563f4ca48ddf8c5e6e4f489b327e63ac8e7a3fc3c12b6`）与[PowerPoint 40 页完整画面版](materials/Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx)（`13.125 MB`，SHA-256 `293cbe829bf21d1ae5c4c285b30bba62f6309864451ef9627fb6158dba4363c0`）。完整校验清单与待验项见[A01–A07 验收报告](docs/slidev-v2-4.7-playback/README.md)。
