# Dify 沙龙 4.7 · C 批 4 页综合收束重构与 P29/P32 措辞优化验收记录

**实施基线**：[93ddff2](https://github.com/xupengfeng/Dify_salong/commit/93ddff20b60fb779cb9ca09e88cf134a44f6c5a9)（B 批 10 页评审通过基线）  
**实施依据**：[4.7 知识专项评审与分批修订实施方案](../沙龙第四阶段4.7知识专项评审与分批修订实施方案.md) · [40 页知识专项台账](../沙龙第四阶段4.7知识内容专项审查与修订台账.md)  
**修订范围**：
- **B 批评审保留的两处措辞微调**：P29 [MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue)、P32 [EvidenceGates.vue](../../materials/slidev-v2/components/EvidenceGates.vue)
- **C 批综合收束页 4 页**：P36–P39 对应 Vue 组件及 [slides.md](../../materials/slidev-v2/slides.md) 讲者备注

---

## 一、构建、工程一致性与双分辨率验收总览

| 核验维度 | 核验结果 | 说明 |
| --- | --- | --- |
| 生产构建 | **通过** | `npm run build` 0 报错（10.67s）；0 个 KaTeX 文件 |
| 页数、揭示与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页、84 次揭示、124 个投影状态**，40 页 `[click]` 与 frontmatter 100% 一致 |
| UnoCSS 冲突扫描 | **通过（0 冲突）** | 全工程 40 个组件 0 同名布局工具类冲突 |
| 1280×720 全状态渲染 | **通过（18/18 态）** | Chrome CDP 实测 6 个变更页（P29/P32/P36–P39）共 18 个画面；初测捕捉并修复 P32 导语折行、P37 末态摘要间距及 P39 卡片右框贴边后，终版 0 越界、0 遮挡 |
| 960×540 缩屏与回退 | **通过（6/6 末态）** | 6 页最密态在 960×540 下 0 异常，6/6 页键盘逐级回退通过 |
| 相邻未改动页核验 | **通过（2/2 页）** | 抽查 P35、P40，版面与页眉页码未受影响 |

---

## 二、K08 约束与 B 批两处措辞微调落实

| 项次 | 页面 | 要求口径 | 本轮落实结果 |
| --- | --- | --- | --- |
| **K08** | P36 | 严格分开“历史实测”（A/A′/B）、“后续实验复测”（V05→V08、V09→V10）与“待执行”（扩样评估排序、补齐缺项后重测），不统一标为本批已复测 | **已落实**：[ReliabilityReview.vue](../../materials/slidev-v2/components/ReliabilityReview.vue) 增设独立“验证状态”列与三类差异化标签（`历史实测` / `后续实验复测` / `待执行`），末步结论明示不混标为已验收 |
| 措辞 1 | P29 | “确保同次答复可回溯原文”改为“提供原文回溯入口；实际依据仍须核对” | **已落实**：[MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue) 已更新（[p29-1](renders/p29-1.jpg)） |
| 措辞 2 | P32 | “模型语义核对（ELSE）决定适用性”改为“非空进入 ELSE，由回答模型核对条款适用性” | **已落实**：[EvidenceGates.vue](../../materials/slidev-v2/components/EvidenceGates.vue) 已更新并保持单行导语不挤压右侧截图（[p32-2](renders/p32-2.jpg)） |

---

## 三、C 批 4 页逐页落实清单与渲染图册

| 页码与组件 | 揭示步数 | 本轮综合抽象与重构要点 | 状态渲染图（1280×720 / 960×540） |
| --- | ---: | --- | --- |
| **P36** [ReliabilityReview.vue](../../materials/slidev-v2/components/ReliabilityReview.vue) | 1 | 从实验现象提炼通用工程诊断与复测方法（沿数据流定位最早失真、先修上游再动下游）；严格落实 **K08** 三类验证状态分层 | [p36-0](renders/p36-0.jpg) → [p36-1](renders/p36-1.jpg) · [960](renders/960x540/p36-1.jpg) |
| **P37** [ChoiceMatrix.vue](../../materials/slidev-v2/components/ChoiceMatrix.vue) | 4 | 保留 6×5 选型矩阵与 5 步聚焦；强化最小必要能力组合原则（结构化查询未必用 LLM、短文档未必用 RAG、固定工具调用未必用 Agent） | [p37-0](renders/p37-0.jpg) → [p37-1](renders/p37-1.jpg) → [p37-2](renders/p37-2.jpg) → [p37-3](renders/p37-3.jpg) → [p37-4](renders/p37-4.jpg) · [960](renders/960x540/p37-4.jpg) |
| **P38** [BookingTransfer.vue](../../materials/slidev-v2/components/BookingTransfer.vue) | 2 | 时间轴显性标出权限跃迁（静态制度 → 只读接口 → 本人确认＋写授权 → 服务端最终落库），强化并发竞态窗口、服务端最终确认与超时未知处理，并审慎引入条件化幂等控制说明（依赖目标接口是否支持） | [p38-0](renders/p38-0.jpg) → [p38-1](renders/p38-1.jpg) → [p38-2](renders/p38-2.jpg) · [960](renders/960x540/p38-2.jpg) |
| **P39** [EvidenceSummary.vue](../../materials/slidev-v2/components/EvidenceSummary.vue) | 1 | **重点重构**：重绘为全课 AI 应用开发知识体系关系示意图（明示“非 Dify 内部架构”且四类能力模块按需组合、非必经串联流程），态 0 建立需求→编排→能力模块→可核验结果与最小必要组合，态 1 补全运行追踪、成组评价与工程迭代闭环 | [p39-0](renders/p39-0.jpg) → [p39-1](renders/p39-1.jpg) · [960](renders/960x540/p39-1.jpg) |

相邻页抽查图：[P35](renders/adjacent/p35-0.jpg) · [P40](renders/adjacent/p40-0.jpg)
