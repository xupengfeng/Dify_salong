# Dify 沙龙 4.7 · 全稿页面排版专项（L01–L08）实施与双分辨率 248 态验收记录

**方案与评审基线**：[a34d812](https://github.com/xupengfeng/Dify_salong/commit/a34d8121eb909c1529be3e0978a2f7f990387a54)（[e7089fa](https://github.com/xupengfeng/Dify_salong/commit/e7089fa8842e0c267432496c1ef00ca49a5a411f) · [82a8b73](https://github.com/xupengfeng/Dify_salong/commit/82a8b7307484217f43e19ce139e112b1b0ef5488)） · **前序课件源码基线**：[eccfcc5](https://github.com/xupengfeng/Dify_salong/commit/eccfcc575ca899645edd11a177d14812b8f42f34)（[5b4e8ef](https://github.com/xupengfeng/Dify_salong/commit/5b4e8ef931a8fca87a0cbaa7841c8e7c3a9e20fa)） · **知识与文字冻结基线**：[478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f)  
**执行依据**：[4.7 技术绘图收尾评审与全稿排版播放实施方案](../沙龙第四阶段4.7技术绘图收尾评审与全稿排版播放实施方案.md) · [4.2 整体视觉规范 V1.0](../沙龙第四阶段4.2整体视觉规范V1.0.md#vs) · [G6 验收记录](../slidev-v2-4.7-g6/README.md) · [V01–V16 脱敏运行数据](../runs/2026-12-15-p29-p34/runs.json)

本专项以最新远端 `main` 基线 `a34d812`（课件源码 `eccfcc5`）为起点，严格按实施方案第二节完成 **全稿页面排版专项 L01–L08**。全稿冻结 **五章 40 页、100 分钟（含实操 40 分钟）、84 次页内揭示、124 个投影状态**；全程仅在确有可读性、边距、孤字换行或教学示意常驻标识必要时改动组件，共修改 **23 个 Vue 组件** 与 **`slides.md`（仅 P40 备注状态句）** 共 **24 个源码文件**，其余 **17 个 Vue 组件** 完整保留零改动；`style.css`、`salon.css`、`layouts/lecture.vue`、原生实验截图、`docs/runs/` 原始台账、`package*.json` 及历史离线播放包均保持只读零改动。经生产构建与无头 Edge CDP 全态采集，已完成 **`1280×720`（124 态）＋ `960×540`（124 态）＝ 248 张** 全稿双分辨率渲染图归档，全部 248 态实测 `0` 404、`0` 越界、`0` 重叠、`0` 破图、`0` 孤字换行、`0` 右缘贴边/溢出、`0` 处 `<14px` 细字。

---

## 一、基线全稿审计发现与 L01–L08 逐项闭环

### 1.1 基线（`eccfcc5`）全稿 124 态实测暴露的真实问题

执行修改前，先对 `eccfcc5` 全稿 40 页 124 态开展静态源码字号审计与 `1280×720` 无头 Edge CDP 几何/断行扫描，除实施方案已知问题外，额外定位到 **4 处实际文本越出卡片右缘（`rightGap < 0`）**、**13 处右缘极紧贴边（`0 < rightGap < 6px`）** 与 **4 页 5 态孤字换行**，以及 **13 页共 81 处 `<14px` 细字**：

| 问题类别 | 基线实测（`eccfcc5`，124 态） | 本专项收口结果（248 态双分辨率） |
| --- | --- | --- |
| 文本实际溢出容器右缘（`rightGap < 0`） | **4 处**（`P29-2` 左下两条说明 `-51.5px` / `-30.7px`、`P27-1` 底栏边界说明 `-11.6px`、`P21-4` 引用原文 `-2.0px`） | **0 处** |
| 文本极紧贴容器右缘（`0 ≤ rightGap < 6px`） | **14 处**（`P18-1..3` 仅 `0.7px`、`P34-1` 分类器框 `4.6px` 及蓝框正文贴边、`P14-1..2` `4.7px`、`P24-0..3` `4.9px`、`P16-0` `5.0px`、`P17-0..2` `5.3px`） | **0 处** |
| 末行孤字换行（`orphan`） | **4 页 5 态**（`P36-0` `.summary` 孤字“因。”、`P03-0/1` `DD` 孤字“后端。”、`P26-0` `DD` 孤字“检索。”、`P35-0` `.sub` 孤字“核验。”） | **0 处** |
| 逻辑画布 `< 14px` 细字（不含 P08 数学下标 `14px`） | **13 页 / 81 处**（最低 `12px` 见 P34，`12.5px` 见 P15/P29/P31/P32） | **0 页 / 0 处** |

### 1.2 L01–L08 专项任务逐项闭环表

| 编号 | 涉及页面 | 实施判定 | 落实详情与核验依据 | 对应源码 |
| --- | --- | --- | --- | --- |
| **L01** | P36 | **修正（1 页）** | 将 `step 0` `.summary` 按意群收敛为等义短句（“先修上游语料与检索句；改动须绑定复测用例，多变量同改不作单归因。”），消除“因。”孤字换行；同步微调表体与徽标字号（`17–19.5px → 18–20px`）及四列宽（`242px 150px 376px 1fr`），消除单元格末行孤字；完整保留 K08 三层状态徽标（`历史实测`、`后续实验复测`、`待执行`）与两态阅读顺序。 | [ReliabilityReview.vue](../../materials/slidev-v2/components/ReliabilityReview.vue) |
| **L02** | P21、P38 | **修正（2 页）** | **P21**：修复 `step 4` `引用原文` 卡片 `-2.0px` 溢出（框宽 `318 → 346`），全五态 `13.5–15px` 细标签提升至 `15.5–18px+`，将 `A03 · 人工核对（无自动评测）` 强化至 `15.5px` 加粗，保留“非真实日志”等全部隔离限定与五层追踪结构。<br>**P38**：全三态双轨时间轴、竞态窗口、应用端观察区及三分支卡片 `13.5–15.5px` 标签提升至 `15–20.5px`，突出可信回执、未知状态观察层次与条件化幂等限定，保留“未接真实日历”常驻范围标。 | [AnswerTrace.vue](../../materials/slidev-v2/components/AnswerTrace.vue) · [BookingTransfer.vue](../../materials/slidev-v2/components/BookingTransfer.vue) |
| **L03** | P27–P30 | **修正（4 页）** | **P27**：修复 `step 1` 底部 `比较边界` `-11.6px` 溢出，三列由 `368 → 372` 均布，标签与转录由 `13.5–15px → 15–16.5px`，保持三库等尺度原图。<br>**P28**：三态去除卡片角冗余文件名，`13.5–15px → 15–17.5px+`，略放大 `step 1/2` 原图读图区，收紧 `step 0` 口径说明避免贴边；完整保留六次历史 B 库召回、`Hit@1 = 1/2`、`Hit@3 = 2/2` 与 G5-R01 排序限定。<br>**P29**：修复 `step 2` 左卡底部 `-51.5px / -30.7px` 越界（左卡宽 `474 → 494` 并按意群精简防溢出），放宽 `step 1` 右栏（`746 → 768`），V01 摘要表头与变量链由 `12.5–14px → 14.5–17.5px`；保持 G5-R02 台账全文送达 vs 表摘要及 `#3` 展开 / `#5` 未展开区分。<br>**P30**：放大 `p30-graph.png`（`1030×358 → 1062×369`）与 `p30-rule.jpg`（重新等比取景 `[10,86,336,392]`，读图区由 `300×557 → 342×635`），路径与结论字号由 `13–14.5px → 14.5–17.5px`，继续分离原生画布与单次路径。 | [CompareLibraries.vue](../../materials/slidev-v2/components/CompareLibraries.vue) · [RankingEvidence.vue](../../materials/slidev-v2/components/RankingEvidence.vue) · [MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue) · [IntentRouting.vue](../../materials/slidev-v2/components/IntentRouting.vue) |
| **L04** | P31、P32 | **修正（2 页）** | **P31**：右栏读图区加宽（`422 → 438`），全部 6 张只读原图在保持原始比例下优化取景与放大（`p31-new.jpg` +19%、`p31-first-answer.jpg` +19% 且底留白清晰、`p31-new2.jpg` +18%、`p31-clarify.jpg` +12%、`p31-history2.jpg` +4%、`p31-pair2.jpg` +5%）；左栏已核对改写句、三阶段分离（T04）与关键条件字号由 `12.5–14px → 14.5–18px+`，保留“两处提示同改不拆分贡献”限定。<br>**P32**：右栏加宽（`422 → 440`），重点放大 `p32-empty.jpg`（`result: []` 取景重裁，读图尺寸 +40% 达 `1.25×`）、`p32-empty-run.jpg`（+9%）、`p32-base.jpg`（+3%）、`p32-limit-only/title.jpg`（+9%）；左栏 IF/ELSE 判空分支、三轮对照表与 T05 边界说明由 `12.5–13.5px → 14–16.5px`，不删“不同库与阈值不可单归因”限定。 | [RewriteHistory.vue](../../materials/slidev-v2/components/RewriteHistory.vue) · [EvidenceGates.vue](../../materials/slidev-v2/components/EvidenceGates.vue) |
| **L05** | P33、P34 | **修正（2 页）** | **P33**：增加卡片 ① 底内边距（`h=202 → 208`），去掉冗余角标文件名，核对清单与注释由 `13.5–14.5px → 15–16.5px`，完整保留两项结论与 `#3/#5` 原文配对。<br>**P34**：`step 1` 加宽左侧路径区（`676 → 694`）与 `分类器（分类 3）` 节点（`120 → 146`），解决蓝框第一条正文贴右缘问题（右留白 `> 24px`），严格保留 `直接回复 3` 终止且无外向箭头及互斥未执行区域（G5-R03）；`step 2` 充分利用右侧留白扩大五类诊断矩阵文字（`15.5–17px → 17.5–18px`）、侧轨说明（`12–15px → 14.5–16.5px`）与底部历史 HTTP 401 隔离区字号（`14.5–15px → 16–16.5px`）。 | [CrossReference.vue](../../materials/slidev-v2/components/CrossReference.vue) · [BoundaryChecks.vue](../../materials/slidev-v2/components/BoundaryChecks.vue) |
| **L06** | P04、P06、P08、P10、P14–P20、P24、P39 | **修正 8 页 / 保留 5 页** | **修正（P14–P20、P24）**：消除全部基线 `tightRight` 与 `<14px` 细字——P14 拓宽 `读者原问` 框并提至 `16px+`；P15 拓宽 Overlap 括号区并将 `12.5–14.5px → 14.5–16px`；P16 拓宽 `先做几何判断` 胶囊并提角度标至 `16.5px`（几何坐标 `unit=82` 零改动）；P17 拓宽 `集合合并 · 未排序无分` 胶囊并提集合标签至 `16px`；P18 修复底栏 `0.7px` 贴边并拓宽 `本题适用` 徽标（`13.5 → 15px`）；P19 拓宽泳道头与限定胶囊（`14.5 → 15.5px`）；P20 拓宽分支节点并将异常出口 C/Agent/护栏由 `13.5–15px → 15–16.5px`；P24 拓宽 `var.field` 图例与 `非空 ELSE` 胶囊并提至 `15.5–16px`。<br>**保留（P04、P06、P08、P10、P39）**：基线几何、字号层次与视觉焦点清晰（0 越界、0 孤字、0 贴边、0 `<14px` 细字，P08 仅数学下标 `x_<t` 为 `14px`），按最小必要原则零改动保留。 | [RagStages.vue](../../materials/slidev-v2/components/RagStages.vue) · [ChunkBoundaries.vue](../../materials/slidev-v2/components/ChunkBoundaries.vue) · [EmbeddingAngles.vue](../../materials/slidev-v2/components/EmbeddingAngles.vue) · [HybridSets.vue](../../materials/slidev-v2/components/HybridSets.vue) · [CandidateRanking.vue](../../materials/slidev-v2/components/CandidateRanking.vue) · [ToolSequence.vue](../../materials/slidev-v2/components/ToolSequence.vue) · [DecisionPaths.vue](../../materials/slidev-v2/components/DecisionPaths.vue) · [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) |
| **L07** | P01–P03、P05、P07、P09、P11–P13、P22、P23、P25、P26、P35、P37、P40 | **修正 4 页 / 保留 12 页** | **P11**：新增全三态常驻 `<p class="scope">输出形态示意 · 非实测</p>` 并同步 `<desc>`，与 P16–P18 教学算例限定一致，不改 `0.3, -0.2, 0.5` 示例值。<br>**P03 / P26 / P35**：仅微调局部栅格列宽与列距（零改动任何文案、K07 边界、原图尺寸及 P26 `step 1` 单行底栏），彻底消除基线检出的 3 处末行孤字（P03“后端。”、P26-0“检索。”、P35-0“核验。”）。<br>**保留（12 页）**：P01、P02、P05、P07、P09、P12、P13、P22、P23（严格保护 `.case-conditions` P0 修复）、P25（保护 T03）、P37（保护六行五列矩阵）、P40（保护 K09 固定资源锚点；仅同步 `slides.md` P40 备注状态句）。 | [ModelOutputs.vue](../../materials/slidev-v2/components/ModelOutputs.vue) · [PlatformRoles.vue](../../materials/slidev-v2/components/PlatformRoles.vue) · [BuildLibrary.vue](../../materials/slidev-v2/components/BuildLibrary.vue) · [AppHandoff.vue](../../materials/slidev-v2/components/AppHandoff.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| **L08** | 全稿 40 页 / 124 态 | **完成全态双分辨率验收** | 在不改动共用 CSS（`style.css`、`salon.css`、`layouts/lecture.vue`）前提下，完成全稿 40 页 124 态在 `1280×720` 与 `960×540` 两档共 **248 个投影画面** 的完整渲染归档、自动几何/断行/资源扫描、40/40 页键盘回退复验、重点态目视抽检与字号例外/原图比例台账归档。 | 见下文第三至六节 |

---

## 二、重点修订页前后对照（标准 `1280×720` 与缩屏 `960×540`）

下表列出 L01–L05 全部优先页及 L06/L07 典型修正页的修订前后直接对照（对照基线图取自已归档的 G4/G5/G6 渲染图册）：

| 任务 | 页面与重点状态 | 修订前基线图（G4/G5/G6） | 修订后（`1280×720`） | 修订后缩屏（`960×540`） | 主要改善点 |
| --- | --- | --- | --- | --- | --- |
| L01 | P36 `step 0`–`1` | [g6/p36-0](../slidev-v2-4.7-g6/renders/p36-0.jpg) · [g6/p36-1](../slidev-v2-4.7-g6/renders/p36-1.jpg) | [p36-0](renders/p36-0.jpg) · [p36-1](renders/p36-1.jpg) | [960/p36-0](renders/960x540/p36-0.jpg) · [960/p36-1](renders/960x540/p36-1.jpg) | `step 0` 底栏消除“因。”孤字变单行；单元格与徽标无孤字且保护 K08 |
| L02 | P21 `step 4` | [g5/p21-4](../slidev-v2-4.7-g5/renders/p21-4.jpg) | [p21-4](renders/p21-4.jpg) | [960/p21-4](renders/960x540/p21-4.jpg) | 修复引用原文 `-2px` 溢出；`A03 · 人工核对` 与细字整体提升至 `15.5px+` |
| L02 | P38 `step 2` | [g5/p38-2](../slidev-v2-4.7-g5/renders/p38-2.jpg) | [p38-2](renders/p38-2.jpg) | [960/p38-2](renders/960x540/p38-2.jpg) | 消除全部 `13.5px` 细字；双轨、竞态与三分支关键限定更易辨认 |
| L03 | P27 `step 1` | [g5/p27-1](../slidev-v2-4.7-g5/renders/p27-1.jpg) | [p27-1](renders/p27-1.jpg) | [960/p27-1](renders/960x540/p27-1.jpg) | 修复底部比较边界 `-11.6px` 溢出；三库文本提至 `15px+` 且等尺度保留 |
| L03 | P28 `step 0`–`2` | [g6/p28-0](../slidev-v2-4.7-g6/renders/p28-0.jpg) · [g6/p28-2](../slidev-v2-4.7-g6/renders/p28-2.jpg) | [p28-0](renders/p28-0.jpg) · [p28-2](renders/p28-2.jpg) | [960/p28-0](renders/960x540/p28-0.jpg) · [960/p28-2](renders/960x540/p28-2.jpg) | 去冗余文件名、略放大证据图并提升矩阵与口径字号至 `15px+` |
| L03 | P29 `step 1`–`2` | [g6/p29-1](../slidev-v2-4.7-g6/renders/p29-1.jpg) · [g6/p29-2](../slidev-v2-4.7-g6/renders/p29-2.jpg) | [p29-1](renders/p29-1.jpg) · [p29-2](renders/p29-2.jpg) | [960/p29-1](renders/960x540/p29-1.jpg) · [960/p29-2](renders/960x540/p29-2.jpg) | 修复 `step 2` 左卡 `-51.5/-30.7px` 溢出；V01 摘要表与变量链提至 `14.5px+` |
| L03 | P30 `step 3` | [g5/p30-3](../slidev-v2-4.7-g5/renders/p30-3.jpg) | [p30-3](renders/p30-3.jpg) | [960/p30-3](renders/960x540/p30-3.jpg) | 放大 `p30-rule.jpg`（+14%）及 `step 0` 画布；变量与结论提至 `14.5px+` |
| L04 | P31 `step 0`–`3` | [g5/p31-0](../slidev-v2-4.7-g5/renders/p31-0.jpg) · [g5/p31-1](../slidev-v2-4.7-g5/renders/p31-1.jpg) · [g5/p31-3](../slidev-v2-4.7-g5/renders/p31-3.jpg) | [p31-0](renders/p31-0.jpg) · [p31-1](renders/p31-1.jpg) · [p31-3](renders/p31-3.jpg) | [960/p31-0](renders/960x540/p31-0.jpg) · [960/p31-1](renders/960x540/p31-1.jpg) · [960/p31-3](renders/960x540/p31-3.jpg) | 6 张原生截图等比放大 4%–19%；左栏改写链与 T04 提至 `14.5–18px+` |
| L04 | P32 `step 0`–`2` | [g5/p32-1](../slidev-v2-4.7-g5/renders/p32-1.jpg) · [g5/p32-2](../slidev-v2-4.7-g5/renders/p32-2.jpg) | [p32-1](renders/p32-1.jpg) · [p32-2](renders/p32-2.jpg) | [960/p32-1](renders/960x540/p32-1.jpg) · [960/p32-2](renders/960x540/p32-2.jpg) | `p32-empty.jpg` 放大 +40%（`result: []` 清晰可读）；左栏与表提至 `14px+` |
| L05 | P33 `step 1` | [g5/p33-1](../slidev-v2-4.7-g5/renders/p33-1.jpg) | [p33-1](renders/p33-1.jpg) | [960/p33-1](renders/960x540/p33-1.jpg) | 扩充卡片 ① 底边距，去角标文件名，细字由 `13.5 → 15px+` |
| L05 | P34 `step 1`–`2` | [g6/p34-1](../slidev-v2-4.7-g6/renders/p34-1.jpg) · [g6/p34-2](../slidev-v2-4.7-g6/renders/p34-2.jpg) | [p34-1](renders/p34-1.jpg) · [p34-2](renders/p34-2.jpg) | [960/p34-1](renders/960x540/p34-1.jpg) · [960/p34-2](renders/960x540/p34-2.jpg) | `step 1` 分类器框拓宽、蓝框右留白充足；`step 2` 诊断表与 401 隔离区显著增字 |
| L06 | P15 `step 1` / P18 `step 3` | [g4/p15-1](../slidev-v2-4.7-g4/renders/p15-1.jpg) · [g4/p18-3](../slidev-v2-4.7-g4/renders/p18-3.jpg) | [p15-1](renders/p15-1.jpg) · [p18-3](renders/p18-3.jpg) | [960/p15-1](renders/960x540/p15-1.jpg) · [960/p18-3](renders/960x540/p18-3.jpg) | P15 消除 `12.5px`；P18 修复 `0.7px` 贴边并拓宽“本题适用”徽标 |
| L07 | P11 `step 0` / P03 `step 1` / P26 `step 0` / P35 `step 0` | [g6/p11-0](../slidev-v2-4.7-g6/renders/p11-0.jpg) · [g6/p03-1](../slidev-v2-4.7-g6/renders/p03-1.jpg) · [g6/p26-0](../slidev-v2-4.7-g6/renders/p26-0.jpg) · [g6/p35-0](../slidev-v2-4.7-g6/renders/p35-0.jpg) | [p11-0](renders/p11-0.jpg) · [p03-1](renders/p03-1.jpg) · [p26-0](renders/p26-0.jpg) · [p35-0](renders/p35-0.jpg) | [960/p11-0](renders/960x540/p11-0.jpg) · [960/p03-1](renders/960x540/p03-1.jpg) · [960/p26-0](renders/960x540/p26-0.jpg) · [960/p35-0](renders/960x540/p35-0.jpg) | P11 新增常驻“输出形态示意 · 非实测”；P03/P26/P35 零改字消除 3 处孤字换行 |

---

## 三、全稿 40 页排版判定台账与 248 态双分辨率索引

下表逐页记录 40 页的修改/保留判定、逻辑画布（`1280×720`）最小字号变化及全部 **248 张**渲染图入口（`1280×720` 124 张 ＋ `960×540` 124 张）。

### 3.1 第一章：AI 应用开发与 Dify 平台认知（P01–P07，7 页 / 18 态 / 36 图）

| 页码 / 组件 | 态数 | 判定 | 最小字号（前→后） | 排版结论与保护说明 | `1280×720` 全态图册 | `960×540` 全态图册 |
| --- | ---: | --- | --- | --- | --- | --- |
| P01 [TitlePage.vue](../../materials/slidev-v2/components/TitlePage.vue) | 1 | **保留** | `20 → 20` | 封面字标、主副标题与五章导览边距均衡，例外结构保护。 | [p01-0](renders/p01-0.jpg) | [960/p01-0](renders/960x540/p01-0.jpg) |
| P02 [MeetingTasks.vue](../../materials/slidev-v2/components/MeetingTasks.vue) | 3 | **保留** | `19 → 19` | 原文、输出与排除项三态清晰，0 越界、0 孤字。 | [p02-0](renders/p02-0.jpg) · [p02-1](renders/p02-1.jpg) · [p02-2](renders/p02-2.jpg) | [960/p02-0](renders/960x540/p02-0.jpg) · [960/p02-1](renders/960x540/p02-1.jpg) · [960/p02-2](renders/960x540/p02-2.jpg) |
| P03 [PlatformRoles.vue](../../materials/slidev-v2/components/PlatformRoles.vue) | 2 | **修正（L07）** | `19 → 19` | 仅调整两栏栅格 `472px 1fr / gap 64px → 420px 1fr / gap 48px`，零改字消除 `DD` 孤字“后端。”。 | [p03-0](renders/p03-0.jpg) · [p03-1](renders/p03-1.jpg) | [960/p03-0](renders/960x540/p03-0.jpg) · [960/p03-1](renders/960x540/p03-1.jpg) |
| P04 [PlatformMap.vue](../../materials/slidev-v2/components/PlatformMap.vue) | 3 | **保留（L06）** | `17.5 → 17.5` | 机制图层次清晰，0 越界/贴边/孤字，最小字号 `17.5px` 属次级辅标，零改动保留。 | [p04-0](renders/p04-0.jpg) · [p04-1](renders/p04-1.jpg) · [p04-2](renders/p04-2.jpg) | [960/p04-0](renders/960x540/p04-0.jpg) · [960/p04-1](renders/960x540/p04-1.jpg) · [960/p04-2](renders/960x540/p04-2.jpg) |
| P05 [AppChoices.vue](../../materials/slidev-v2/components/AppChoices.vue) | 3 | **保留** | `19 → 19` | 五类起点矩阵与 `1.18.0` 范围限定均衡清晰，零改动保留。 | [p05-0](renders/p05-0.jpg) · [p05-1](renders/p05-1.jpg) · [p05-2](renders/p05-2.jpg) | [960/p05-0](renders/960x540/p05-0.jpg) · [960/p05-1](renders/960x540/p05-1.jpg) · [960/p05-2](renders/960x540/p05-2.jpg) |
| P06 [ResourceCalls.vue](../../materials/slidev-v2/components/ResourceCalls.vue) | 3 | **保留（L06）** | `16.5 → 16.5` | 实机截图与分层调用图边距充裕，0 异常，零改动保留。 | [p06-0](renders/p06-0.jpg) · [p06-1](renders/p06-1.jpg) · [p06-2](renders/p06-2.jpg) | [960/p06-0](renders/960x540/p06-0.jpg) · [960/p06-1](renders/960x540/p06-1.jpg) · [960/p06-2](renders/960x540/p06-2.jpg) |
| P07 [ReleaseCycle.vue](../../materials/slidev-v2/components/ReleaseCycle.vue) | 3 | **保留** | `19 → 19` | 五阶段闭环与教学假设说明疏朗清晰，零改动保留。 | [p07-0](renders/p07-0.jpg) · [p07-1](renders/p07-1.jpg) · [p07-2](renders/p07-2.jpg) | [960/p07-0](renders/960x540/p07-0.jpg) · [960/p07-1](renders/960x540/p07-1.jpg) · [960/p07-2](renders/960x540/p07-2.jpg) |

### 3.2 第二章：AI 应用核心技术原理（P08–P21，14 页 / 54 态 / 108 图）

| 页码 / 组件 | 态数 | 判定 | 最小字号（前→后） | 排版结论与保护说明 | `1280×720` 全态图册 | `960×540` 全态图册 |
| --- | ---: | --- | --- | --- | --- | --- |
| P08 [TokenSequence.vue](../../materials/slidev-v2/components/TokenSequence.vue) | 5 | **保留（L06）** | `14 → 14` | 仅数学下标 `x_<t` 为 `14px`（全部正文/标签 `≥16.5px`），0 异常，零改动保留。 | [p08-0](renders/p08-0.jpg) · [p08-1](renders/p08-1.jpg) · [p08-2](renders/p08-2.jpg) · [p08-3](renders/p08-3.jpg) · [p08-4](renders/p08-4.jpg) | [960/p08-0](renders/960x540/p08-0.jpg) · [960/p08-1](renders/960x540/p08-1.jpg) · [960/p08-2](renders/960x540/p08-2.jpg) · [960/p08-3](renders/960x540/p08-3.jpg) · [960/p08-4](renders/960x540/p08-4.jpg) |
| P09 [PromptEvidence.vue](../../materials/slidev-v2/components/PromptEvidence.vue) | 3 | **保留** | `19 → 19` | 实机提示词原图与外侧蓝括号清晰零压图，零改动保留。 | [p09-0](renders/p09-0.jpg) · [p09-1](renders/p09-1.jpg) · [p09-2](renders/p09-2.jpg) | [960/p09-0](renders/960x540/p09-0.jpg) · [960/p09-1](renders/960x540/p09-1.jpg) · [960/p09-2](renders/960x540/p09-2.jpg) |
| P10 [ContextWindow.vue](../../materials/slidev-v2/components/ContextWindow.vue) | 4 | **保留（L06）** | `15.5 → 15.5` | 三概念辨析与反事实情景布局均衡，0 异常，零改动保留。 | [p10-0](renders/p10-0.jpg) · [p10-1](renders/p10-1.jpg) · [p10-2](renders/p10-2.jpg) · [p10-3](renders/p10-3.jpg) | [960/p10-0](renders/960x540/p10-0.jpg) · [960/p10-1](renders/960x540/p10-1.jpg) · [960/p10-2](renders/960x540/p10-2.jpg) · [960/p10-3](renders/960x540/p10-3.jpg) |
| P11 [ModelOutputs.vue](../../materials/slidev-v2/components/ModelOutputs.vue) | 3 | **修正（L07）** | `19 → 19` | 增加全三态常驻 `<p class="scope">输出形态示意 · 非实测</p>` 并同步 `<desc>`，不改 `0.3, -0.2, 0.5` 示例值。 | [p11-0](renders/p11-0.jpg) · [p11-1](renders/p11-1.jpg) · [p11-2](renders/p11-2.jpg) | [960/p11-0](renders/960x540/p11-0.jpg) · [960/p11-1](renders/960x540/p11-1.jpg) · [960/p11-2](renders/960x540/p11-2.jpg) |
| P12 [WorkflowTrace.vue](../../materials/slidev-v2/components/WorkflowTrace.vue) | 4 | **保留** | `19 → 19` | 原生画布与控制/数据流对照清晰，0 异常，零改动保留。 | [p12-0](renders/p12-0.jpg) · [p12-1](renders/p12-1.jpg) · [p12-2](renders/p12-2.jpg) · [p12-3](renders/p12-3.jpg) | [960/p12-0](renders/960x540/p12-0.jpg) · [960/p12-1](renders/960x540/p12-1.jpg) · [960/p12-2](renders/960x540/p12-2.jpg) · [960/p12-3](renders/960x540/p12-3.jpg) |
| P13 [ConversationHistory.vue](../../materials/slidev-v2/components/ConversationHistory.vue) | 4 | **保留** | `19 → 19` | 会话条件演进与 K03/A02 备注清晰完整，零改动保留。 | [p13-0](renders/p13-0.jpg) · [p13-1](renders/p13-1.jpg) · [p13-2](renders/p13-2.jpg) · [p13-3](renders/p13-3.jpg) | [960/p13-0](renders/960x540/p13-0.jpg) · [960/p13-1](renders/960x540/p13-1.jpg) · [960/p13-2](renders/960x540/p13-2.jpg) · [960/p13-3](renders/960x540/p13-3.jpg) |
| P14 [RagStages.vue](../../materials/slidev-v2/components/RagStages.vue) | 3 | **修正（L06）** | `15.5 → 16` | 拓宽 `读者原问` 框消除 `4.7px` 贴边，次级标签提至 `16px+`。 | [p14-0](renders/p14-0.jpg) · [p14-1](renders/p14-1.jpg) · [p14-2](renders/p14-2.jpg) | [960/p14-0](renders/960x540/p14-0.jpg) · [960/p14-1](renders/960x540/p14-1.jpg) · [960/p14-2](renders/960x540/p14-2.jpg) |
| P15 [ChunkBoundaries.vue](../../materials/slidev-v2/components/ChunkBoundaries.vue) | 4 | **修正（L06）** | `12.5 → 14.5` | 拓宽左侧 Overlap 括号区，消除全部 `<14px` 细字，表头与片段标签分层清晰。 | [p15-0](renders/p15-0.jpg) · [p15-1](renders/p15-1.jpg) · [p15-2](renders/p15-2.jpg) · [p15-3](renders/p15-3.jpg) | [960/p15-0](renders/960x540/p15-0.jpg) · [960/p15-1](renders/960x540/p15-1.jpg) · [960/p15-2](renders/960x540/p15-2.jpg) · [960/p15-3](renders/960x540/p15-3.jpg) |
| P16 [EmbeddingAngles.vue](../../materials/slidev-v2/components/EmbeddingAngles.vue) | 3 | **修正（L06）** | `15.5 → 16.5` | 拓宽 `先做几何判断` 胶囊消除 `5.0px` 贴边，角度标提至 `16.5px`；等比坐标零改动。 | [p16-0](renders/p16-0.jpg) · [p16-1](renders/p16-1.jpg) · [p16-2](renders/p16-2.jpg) | [960/p16-0](renders/960x540/p16-0.jpg) · [960/p16-1](renders/960x540/p16-1.jpg) · [960/p16-2](renders/960x540/p16-2.jpg) |
| P17 [HybridSets.vue](../../materials/slidev-v2/components/HybridSets.vue) | 3 | **修正（L06）** | `14.5 → 15.5` | 拓宽 `集合合并 · 未排序无分` 胶囊消除 `5.3px` 贴边，集合行标提至 `16px`。 | [p17-0](renders/p17-0.jpg) · [p17-1](renders/p17-1.jpg) · [p17-2](renders/p17-2.jpg) | [960/p17-0](renders/960x540/p17-0.jpg) · [960/p17-1](renders/960x540/p17-1.jpg) · [960/p17-2](renders/960x540/p17-2.jpg) |
| P18 [CandidateRanking.vue](../../materials/slidev-v2/components/CandidateRanking.vue) | 4 | **修正（L06）** | `13.5 → 15` | 修复左栏底句 `0.7px` 贴边；拓宽 `本题适用` 徽标（`13.5 → 15px`）并提 `Top K = 2` 至 `16px`。 | [p18-0](renders/p18-0.jpg) · [p18-1](renders/p18-1.jpg) · [p18-2](renders/p18-2.jpg) · [p18-3](renders/p18-3.jpg) | [960/p18-0](renders/960x540/p18-0.jpg) · [960/p18-1](renders/960x540/p18-1.jpg) · [960/p18-2](renders/960x540/p18-2.jpg) · [960/p18-3](renders/960x540/p18-3.jpg) |
| P19 [ToolSequence.vue](../../materials/slidev-v2/components/ToolSequence.vue) | 5 | **修正（L06）** | `14.5 → 15.5` | 微拓泳道头与限定胶囊，次级标注统一提至 `15.5px+`，三方时序与鉴权边界不变。 | [p19-0](renders/p19-0.jpg) · [p19-1](renders/p19-1.jpg) · [p19-2](renders/p19-2.jpg) · [p19-3](renders/p19-3.jpg) · [p19-4](renders/p19-4.jpg) | [960/p19-0](renders/960x540/p19-0.jpg) · [960/p19-1](renders/960x540/p19-1.jpg) · [960/p19-2](renders/960x540/p19-2.jpg) · [960/p19-3](renders/960x540/p19-3.jpg) · [960/p19-4](renders/960x540/p19-4.jpg) |
| P20 [DecisionPaths.vue](../../materials/slidev-v2/components/DecisionPaths.vue) | 4 | **修正（L06）** | `13.5 → 15` | 拓宽分支胶囊并提升 `异常出口 C`、Agent 闭环及护栏至 `15–16.5px`，消除 `<14px`。 | [p20-0](renders/p20-0.jpg) · [p20-1](renders/p20-1.jpg) · [p20-2](renders/p20-2.jpg) · [p20-3](renders/p20-3.jpg) | [960/p20-0](renders/960x540/p20-0.jpg) · [960/p20-1](renders/960x540/p20-1.jpg) · [960/p20-2](renders/960x540/p20-2.jpg) · [960/p20-3](renders/960x540/p20-3.jpg) |
| P21 [AnswerTrace.vue](../../materials/slidev-v2/components/AnswerTrace.vue) | 5 | **修正（L02）** | `13.5 → 15.5` | 修复 `step 4` 引用原文 `-2px` 溢出；`A03` 及全五层追踪标签统一提至 `15.5px+`。 | [p21-0](renders/p21-0.jpg) · [p21-1](renders/p21-1.jpg) · [p21-2](renders/p21-2.jpg) · [p21-3](renders/p21-3.jpg) · [p21-4](renders/p21-4.jpg) | [960/p21-0](renders/960x540/p21-0.jpg) · [960/p21-1](renders/960x540/p21-1.jpg) · [960/p21-2](renders/960x540/p21-2.jpg) · [960/p21-3](renders/960x540/p21-3.jpg) · [960/p21-4](renders/960x540/p21-4.jpg) |

### 3.3 第三章：智能问答助手设计与编排蓝图（P22–P24，3 页 / 9 态 / 18 图）

| 页码 / 组件 | 态数 | 判定 | 最小字号（前→后） | 排版结论与保护说明 | `1280×720` 全态图册 | `960×540` 全态图册 |
| --- | ---: | --- | --- | --- | --- | --- |
| P22 [ServiceScope.vue](../../materials/slidev-v2/components/ServiceScope.vue) | 2 | **保留** | `19 → 19` | 三列服务边界字号与留白均衡，0 异常，零改动保留。 | [p22-0](renders/p22-0.jpg) · [p22-1](renders/p22-1.jpg) | [960/p22-0](renders/960x540/p22-0.jpg) · [960/p22-1](renders/960x540/p22-1.jpg) |
| P23 [AcceptanceCases.vue](../../materials/slidev-v2/components/AcceptanceCases.vue) | 3 | **保留（保护 P0）** | `19 → 19` | 零源码改动；严格保护 `.case-conditions` P0 修复，双分辨率全 3 态零重叠。 | [p23-0](renders/p23-0.jpg) · [p23-1](renders/p23-1.jpg) · [p23-2](renders/p23-2.jpg) | [960/p23-0](renders/960x540/p23-0.jpg) · [960/p23-1](renders/960x540/p23-1.jpg) · [960/p23-2](renders/960x540/p23-2.jpg) |
| P24 [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) | 4 | **修正（L06）** | `15 → 15.5` | 拓宽 `var.field` 图例盒与 `非空 ELSE` 胶囊，消除 4 态 `4.9px` 贴边，微提至 `15.5–16px`。 | [p24-0](renders/p24-0.jpg) · [p24-1](renders/p24-1.jpg) · [p24-2](renders/p24-2.jpg) · [p24-3](renders/p24-3.jpg) | [960/p24-0](renders/960x540/p24-0.jpg) · [960/p24-1](renders/960x540/p24-1.jpg) · [960/p24-2](renders/960x540/p24-2.jpg) · [960/p24-3](renders/960x540/p24-3.jpg) |

### 3.4 第四章：智能问答助手实战（P25–P35，11 页 / 30 态 / 60 图）

| 页码 / 组件 | 态数 | 判定 | 最小字号（前→后） | 排版结论与保护说明 | `1280×720` 全态图册 | `960×540` 全态图册 |
| --- | ---: | --- | --- | --- | --- | --- |
| P25 [LabStart.vue](../../materials/slidev-v2/components/LabStart.vue) | 2 | **保留（保护 T03）** | `19 → 19` | 零源码改动；严格保护 T03 本机模型配置与普通成员权限分离表述，双分辨率 0 异常。 | [p25-0](renders/p25-0.jpg) · [p25-1](renders/p25-1.jpg) | [960/p25-0](renders/960x540/p25-0.jpg) · [960/p25-1](renders/960x540/p25-1.jpg) |
| P26 [BuildLibrary.vue](../../materials/slidev-v2/components/BuildLibrary.vue) | 2 | **修正（L07）** | `19 → 19` | 仅微调 `.settings` 列宽/列距及 `dd` `23 → 22px`，消除 `step 0` 孤字“检索。”；保护 `step 1` 双分辨率单行底栏。 | [p26-0](renders/p26-0.jpg) · [p26-1](renders/p26-1.jpg) | [960/p26-0](renders/960x540/p26-0.jpg) · [960/p26-1](renders/960x540/p26-1.jpg) |
| P27 [CompareLibraries.vue](../../materials/slidev-v2/components/CompareLibraries.vue) | 2 | **修正（L03）** | `13.5 → 15` | 修复 `step 1` 底栏边界 `-11.6px` 溢出；三库等尺度保留，字号升至 `15–16.5px`。 | [p27-0](renders/p27-0.jpg) · [p27-1](renders/p27-1.jpg) | [960/p27-0](renders/960x540/p27-0.jpg) · [960/p27-1](renders/960x540/p27-1.jpg) |
| P28 [RankingEvidence.vue](../../materials/slidev-v2/components/RankingEvidence.vue) | 3 | **修正（L03）** | `13.5 → 15` | 删冗余文件名、略放大 `step 1/2` 证据图，字号提至 `15–17.5px+`，保留 G5-R01 与指标口径。 | [p28-0](renders/p28-0.jpg) · [p28-1](renders/p28-1.jpg) · [p28-2](renders/p28-2.jpg) | [960/p28-0](renders/960x540/p28-0.jpg) · [960/p28-1](renders/960x540/p28-1.jpg) · [960/p28-2](renders/960x540/p28-2.jpg) |
| P29 [MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue) | 3 | **修正（L03）** | `12.5 → 14.5` | 修复 `step 2` 左卡 `-51.5/-30.7px` 溢出；放宽 V01 摘要表与变量链并消除全部 17 处 `<14px`，保护 G5-R02。 | [p29-0](renders/p29-0.jpg) · [p29-1](renders/p29-1.jpg) · [p29-2](renders/p29-2.jpg) | [960/p29-0](renders/960x540/p29-0.jpg) · [960/p29-1](renders/960x540/p29-1.jpg) · [960/p29-2](renders/960x540/p29-2.jpg) |
| P30 [IntentRouting.vue](../../materials/slidev-v2/components/IntentRouting.vue) | 4 | **修正（L03）** | `13 → 14.5` | 放大画布与 `p30-rule.jpg`（+14%），字号提至 `14.5–17.5px`，消除全部 `<14px`。 | [p30-0](renders/p30-0.jpg) · [p30-1](renders/p30-1.jpg) · [p30-2](renders/p30-2.jpg) · [p30-3](renders/p30-3.jpg) | [960/p30-0](renders/960x540/p30-0.jpg) · [960/p30-1](renders/960x540/p30-1.jpg) · [960/p30-2](renders/960x540/p30-2.jpg) · [960/p30-3](renders/960x540/p30-3.jpg) |
| P31 [RewriteHistory.vue](../../materials/slidev-v2/components/RewriteHistory.vue) | 4 | **修正（L04）** | `12.5 → 14.5` | 6 张原生截图全部等比放大 4%–19%；左栏改写链与 T04 升至 `14.5–18px+`，消除全部 `<14px`。 | [p31-0](renders/p31-0.jpg) · [p31-1](renders/p31-1.jpg) · [p31-2](renders/p31-2.jpg) · [p31-3](renders/p31-3.jpg) | [960/p31-0](renders/960x540/p31-0.jpg) · [960/p31-1](renders/960x540/p31-1.jpg) · [960/p31-2](renders/960x540/p31-2.jpg) · [960/p31-3](renders/960x540/p31-3.jpg) |
| P32 [EvidenceGates.vue](../../materials/slidev-v2/components/EvidenceGates.vue) | 3 | **修正（L04）** | `12.5 → 14` | `p32-empty.jpg` 放大 +40% 达 `1.25×`；右栏加宽，消除全部 18 处 `<14px`，保护 T05 边界。 | [p32-0](renders/p32-0.jpg) · [p32-1](renders/p32-1.jpg) · [p32-2](renders/p32-2.jpg) | [960/p32-0](renders/960x540/p32-0.jpg) · [960/p32-1](renders/960x540/p32-1.jpg) · [960/p32-2](renders/960x540/p32-2.jpg) |
| P33 [CrossReference.vue](../../materials/slidev-v2/components/CrossReference.vue) | 2 | **修正（L05）** | `13.5 → 15` | 增大卡片 ① 底内边距、去冗余文件名，消除全部 7 处 `<14px`，保留 `#3/#5` 双依据配对。 | [p33-0](renders/p33-0.jpg) · [p33-1](renders/p33-1.jpg) | [960/p33-0](renders/960x540/p33-0.jpg) · [960/p33-1](renders/960x540/p33-1.jpg) |
| P34 [BoundaryChecks.vue](../../materials/slidev-v2/components/BoundaryChecks.vue) | 3 | **修正（L05）** | `12 → 14.5` | `step 1` 拓宽分类器框与蓝框右留白，保护 G5-R03 终止与未执行区；`step 2` 矩阵与 401 区整体增字，消除全部 8 处 `<14px`。 | [p34-0](renders/p34-0.jpg) · [p34-1](renders/p34-1.jpg) · [p34-2](renders/p34-2.jpg) | [960/p34-0](renders/960x540/p34-0.jpg) · [960/p34-1](renders/960x540/p34-1.jpg) · [960/p34-2](renders/960x540/p34-2.jpg) |
| P35 [AppHandoff.vue](../../materials/slidev-v2/components/AppHandoff.vue) | 2 | **修正（L07 / 保护 K07）** | `19 → 19` | 仅调整 `.handoff` 列宽与列距 `1fr 536px / 74px → 1fr 596px / 40px`，零改字消除 `step 0` `.sub` 孤字“核验。”，K07 与原图不变。 | [p35-0](renders/p35-0.jpg) · [p35-1](renders/p35-1.jpg) | [960/p35-0](renders/960x540/p35-0.jpg) · [960/p35-1](renders/960x540/p35-1.jpg) |

### 3.5 第五章与课后资源（P36–P40，5 页 / 13 态 / 26 图）

| 页码 / 组件 | 态数 | 判定 | 最小字号（前→后） | 排版结论与保护说明 | `1280×720` 全态图册 | `960×540` 全态图册 |
| --- | ---: | --- | --- | --- | --- | --- |
| P36 [ReliabilityReview.vue](../../materials/slidev-v2/components/ReliabilityReview.vue) | 2 | **修正（L01 / 保护 K08）** | `17 → 18` | 消除 `step 0` 底栏“因。”孤字变单行；调优列宽与字号消除表内孤字；严格保护 K08 三层状态。 | [p36-0](renders/p36-0.jpg) · [p36-1](renders/p36-1.jpg) | [960/p36-0](renders/960x540/p36-0.jpg) · [960/p36-1](renders/960x540/p36-1.jpg) |
| P37 [ChoiceMatrix.vue](../../materials/slidev-v2/components/ChoiceMatrix.vue) | 5 | **保留（保护矩阵）** | `19 → 19` | 零源码改动；保留六行五列矩阵与 5 态渐进焦点，双分辨率 0 异常。 | [p37-0](renders/p37-0.jpg) · [p37-1](renders/p37-1.jpg) · [p37-2](renders/p37-2.jpg) · [p37-3](renders/p37-3.jpg) · [p37-4](renders/p37-4.jpg) | [960/p37-0](renders/960x540/p37-0.jpg) · [960/p37-1](renders/960x540/p37-1.jpg) · [960/p37-2](renders/960x540/p37-2.jpg) · [960/p37-3](renders/960x540/p37-3.jpg) · [960/p37-4](renders/960x540/p37-4.jpg) |
| P38 [BookingTransfer.vue](../../materials/slidev-v2/components/BookingTransfer.vue) | 3 | **修正（L02）** | `13.5 → 15` | 消除全部 7 处 `<14px`，提升双轨权限、并发竞态与未知状态关键限定字号至 `15–20.5px`。 | [p38-0](renders/p38-0.jpg) · [p38-1](renders/p38-1.jpg) · [p38-2](renders/p38-2.jpg) | [960/p38-0](renders/960x540/p38-0.jpg) · [960/p38-1](renders/960x540/p38-1.jpg) · [960/p38-2](renders/960x540/p38-2.jpg) |
| P39 [EvidenceSummary.vue](../../materials/slidev-v2/components/EvidenceSummary.vue) | 2 | **保留（L06）** | `18.5 → 18.5` | 全课知识闭环与 4 枚共享图标均衡清晰，仅 1 处辅标 `18.5px`，0 异常，零改动保留。 | [p39-0](renders/p39-0.jpg) · [p39-1](renders/p39-1.jpg) | [960/p39-0](renders/960x540/p39-0.jpg) · [960/p39-1](renders/960x540/p39-1.jpg) |
| P40 [CourseSources.vue](../../materials/slidev-v2/components/CourseSources.vue) | 1 | **保留（保护 K09）** | `19 → 19` | `CourseSources.vue` 零改动；仅更新 `slides.md` P40 讲者备注状态句；资源计数见第五节。 | [p40-0](renders/p40-0.jpg) | [960/p40-0](renders/960x540/p40-0.jpg) |

---

## 四、字号层级、例外台账与原图取景比例审计

### 4.1 字号基准执行与有依据局部例外台账

全稿保留 `style.css` / `salon.css` 既定字号体系（页标题 `46px`、题头/范围标 `19–22px`、正文/结论 `22–28px`、表体 `21–24px`），不依赖外部字体 CDN，使用本机系统无衬线/等宽回退栈（`Segoe UI` / `Microsoft YaHei` / `PingFang SC` / `Consolas`）。全部 **40 页已消除 `< 14px` 细字**（由基线 13 页 81 处降至 `0`），全稿 **0 处无单位 SVG `font-size` 属性**。以下为低于通用次级目标（`19px`）的局部例外台账及保留依据：

| 例外区间（`1280×720`） | 涉及页面 | 局部内容类型与保留依据 |
| --- | --- | --- |
| `18–18.5px` | P36（`18px` 状态徽标）、P39（`18.5px` 1 处闭环标签） | 紧贴 `19px` 门槛的紧凑状态胶囊，主表体与结论仍保持 `20–24px`，双分辨率清晰无折行。 |
| `16–17.5px` | P04、P06、P14、P16 | 多区块机制图内的辅注、轴标与来源行；关键判断、公式关系与结论均保持 `19–26px`。 |
| `15–15.5px` | P10、P17、P18、P19、P20、P21、P24、P27、P28、P33、P38 | 密集时序/追踪/对照机制图的次级变量名、微胶囊与卡片内证据注记；较基线 `13.5–14.5px` 已普遍上提 `1–2px`，且所有决定业务判断的主条件、A03、回执与核心结论均在 `16–22px+`。 |
| `14.5px` | P15、P29、P30、P31、P34 | 含实机截图＋多列表格/变量链的复合证据页（如 P29 V01 摘要表列头、P31/P34 侧轨辅标）；较基线 `12–13px` 提升 `1.5–2.5px`，主改写句、判别结论与规则条件已同步升至 `16.5–20px+`。 |
| `14px`（全稿下限） | P08（1 处数学下标 `x_<t`）、P32（2 处微标签：`确定性程序判定`、`ELSE:非空`） | P08 属标准数学下标（正文均 `≥16.5px`）；P32 仅 2 处流程图连线徽标为 `14px`，其余判空表、T05 边界与主结论均在 `15–20px+`。 |

### 4.2 密集证据页原图只读保护与读图区放大审计（P27–P34）

所有原生截图继续只读沿用 `public/practicum/` 原件，零改绘、零拉伸变形、零跨运行拼接；对 L03/L04 重点页在不裁断有效业务信息的前提下优化取景并等比放大读图区（`1280×720` 逻辑画布实测渲染尺寸）：

| 页面与原图 | 基线显示尺寸（`1280×720`） | 本轮显示尺寸（`1280×720`） | 变化幅度与读图收益 |
| --- | --- | --- | --- |
| P28 `step 2` `p17-rerank-reserved.jpg` | `726 × 673` | `756 × 701` | **+4%**；重排候选分值与片段标题更清晰 |
| P30 `step 0` `p30-graph.png` | `1030 × 358` | `1062 × 369` | **+3%**；完整 Chatflow 画布节点更易读 |
| P30 `step 3` `p30-rule.jpg` | `300 × 557` | `342 × 635` | **+14%**（重裁取景 `[10,86,336,392]`，比例 `0.84× → 0.96×`）；V04 规则答复字迹显著放大 |
| P31 `step 0` `p31-new.jpg` / `p31-first-answer.jpg` | `320×335` / `236×445` | `381×399` / `280×528` | **+19%** / **+19%**（`1.09×` / `0.79×`）；V05 追问与错答关键句更易辨认且底边距充足 |
| P31 `step 1` `p31-new2.jpg` / `p31-clarify.jpg` | `340×353` / `340×425` | `401×416` / `380×474` | **+18%** / **+12%**（`1.14×` / `1.07×`）；V08 追问确认原图清晰度明显提升 |
| P31 `step 2` `p31-history2.jpg` / `step 3` `p31-pair2.jpg` | `342×377` / `382×649` | `354×390` / `399×678` | **+4%** / **+5%**（`1.03×` / `1.12×`）；V10 改写与同次答复同屏更易核对 |
| P32 `step 1` `p32-empty.jpg` / `p32-empty-run.jpg` | `299×308` / `262×308` | `420×433` / `285×336` | **+40%**（`0.89× → 1.25×`）/ **+9%**（`0.80×`）；`result: []` 空数组证据在缩屏亦可辨 |
| P32 `step 0/2` `p32-base.jpg` / `p32-limit-only/title.jpg` | `382×645` / `364×89` | `394×665` / `396×97` | **+3%** / **+9%**（`1.10×` / `1.13×`）；V11 基线与 V13 缺项片段标头更清楚 |

---

## 五、变更范围、非改动保护与 P40 资源分口径核验

- **本轮修改的源码文件（共 24 个）**：
  - **23 个 Vue 组件**：L01（`ReliabilityReview.vue`）、L02（`AnswerTrace.vue`、`BookingTransfer.vue`）、L03（`CompareLibraries.vue`、`RankingEvidence.vue`、`MinimalAssistant.vue`、`IntentRouting.vue`）、L04（`RewriteHistory.vue`、`EvidenceGates.vue`）、L05（`CrossReference.vue`、`BoundaryChecks.vue`）、L06（`RagStages.vue`、`ChunkBoundaries.vue`、`EmbeddingAngles.vue`、`HybridSets.vue`、`CandidateRanking.vue`、`ToolSequence.vue`、`DecisionPaths.vue`、`AssistantPlan.vue`）、L07（`ModelOutputs.vue`、`PlatformRoles.vue`、`BuildLibrary.vue`、`AppHandoff.vue`）。
  - **1 个讲稿主文件**：`slides.md`（仅更新 P40 讲者备注末尾状态句，零改动页数、frontmatter `clicks` 与 `[click]` 标记）。
- **严格保留零改动的范围**：
  - **17 个 Vue 组件**：P01、P02、P04、P05、P06、P07、P08、P09、P10、P12、P13、P22、P23（P0）、P25（T03）、P37（6×5 矩阵）、P39、P40（K09）。
  - **共用框架与资产**：`style.css`、`salon.css`、`layouts/lecture.vue`、`LabShot.vue`、`data/labImages.js`、`data/loanRules.js`、`play.mjs`、`package.json`、`package-lock.json`、`public/practicum/*`、`public/evidence/*`、`public/art/*`、`docs/runs/*`、历史离线播放包（`3e9efe4`、`25cb91b` 及历次阶段包）以及本地 6 个环境/部署文件与 `.mineru-service.lock` 均保持完全隔离零改动。
- **P40 资源按分口径独立核验**（遵循 G6 收尾评审确定的口径）：
  - **仓库资源链接**：共 **14 个链接条目**，去重后对应 **9 个仓库文档路径**，全部锚定冻结提交 `193c70ba05cc292dd30f0c0c265aaf5dc717d5d7`；经 `git ls-tree` 逐路径复核，9 个文档路径在该提交下全部存在。
  - **外部官方 Dify 链接**：共 **4 项**（1 项 GitHub 1.18.0 Release + 3 项 `docs.dify.ai` 文档，须联网；本轮未执行联网外链点击校验）。
  - **本地离线 L1 语料**：共 **3 份**（`guide-original.md`、`guide-clean.md`、`guide-limited.md`），经核查在 `materials/slidev-v2/public/practicum/` 与最新构建目录 `materials/slidev-v2/dist/practicum/` 中均完整存在；实际点击下载与内容一致性校验留待 A06 断网播放验收执行。

---

## 六、工程构建、248 态双分辨率自动扫描、目视抽检与 40/40 键盘回退结果

| 核验项 | 验收结果 | 实测详情 |
| --- | --- | --- |
| 生产构建与静态产物 | **通过** | `npm run build` 退出码 `0`（Vite `10.15 s`）；`dist/` 含 `0` 个 KaTeX 冗余字体、`7` 枚 `/art/p39-*.png`、`3` 份 `/evidence/*`、`41` 份 `/practicum/*`（含 3 份 L1 `.md` 离线语料） |
| 静态结构与字号规范 | **通过（0 偏差）** | 全稿保持 **40 页 / 84 次揭示 / 124 个投影状态**；40 页讲者备注 `[click]` 与 frontmatter `clicks` 偏差 `0` 处；全部 40 个组件无单位 SVG `font-size` 冲突 `0` 处；全稿 `<14px` 元素 `0` 处 |
| `1280×720` 全态自动扫描 | **通过（124/124）** | 无头 Edge CDP 采集并扫描全部 40 页 124 态：`0` HTTP 404、`0` 越界、`0` 文本重叠、`0` 破图、`0` 孤字换行、`0` 右缘贴边/溢出（`tightRight < 6px`） |
| `960×540` 全态缩屏压力扫描 | **通过（124/124）** | 同一构建产物在 `960×540` 视口采集并扫描全部 40 页 124 态：`0` HTTP 404、`0` 越界、`0` 文本重叠、`0` 破图、`0` 孤字换行、`0` 右缘贴边/溢出；合计归档 **248 张**渲染图（0 缺图） |
| 40/40 页键盘步进与回退检测 | **通过（40/40）** | 无头 Edge CDP 在全部 40 页逐页执行 `ArrowRight` / `ArrowLeft` 前翻与回退校验：全部 38 个多态页状态互异（`distinct=true`）且完全可逆（`reversible=true`），单态页 P01/P40（`clicks: 0`）无异常状态漂移（不冒充多步动画） |
| 人工目视抽检 | **通过** | 逐张审看涵盖全部优先修改页、保护页及缩屏压力态的 **34 张终态渲染图**：标准态 `P03-1`、`P11-0`、`P15-1`、`P18-3`、`P19-4`、`P20-3`、`P21-4`、`P23-2`、`P24-3`、`P25-0`、`P26-0`、`P26-1`、`P27-1`、`P28-0`、`P28-2`、`P29-1`、`P29-2`、`P30-3`、`P31-0`、`P31-1`、`P31-3`、`P32-1`、`P32-2`、`P33-1`、`P34-1`、`P34-2`、`P35-0`、`P36-0`、`P37-4`、`P38-2`、`P40-0`（31 张）及缩屏态 `960/p31-3`、`960/p32-1`、`960/p36-0`（3 张），均确认文字清晰、主判断可读、原图不压边、保护项无回归 |

---

## 七、阶段收尾状态与未验项边界声明

- **当前阶段状态**：全稿页面排版专项 **L01–L08 已完成实施与 248 态双分辨率渲染归档**，待独立评审确认并冻结排版结果后，再进入下一阶段 **动画与播放专项（A01–A07）**。
- **明确未执行与未验证边界（不提前宣称通过）**：
  1. **尚未执行 A01–A07 动画与播放专项**：本轮逐页 40/40 CDP 键盘回退仅用于排版改动回归，**不替代** A02/A03 从 P01 连续贯穿至 P40 再逆序回到 P01 的完整 123 次状态转移、章节路由直达与刷新恢复测试，也不替代 A04 同浏览器 `/presenter/1` 与投影 `/1` 双窗口同步核验。
  2. **尚未重打或覆盖任何离线播放包**：按实施方案约定，排版评审冻结前不提前构建最终离线候选 ZIP；仓库中的历史播放包（`3e9efe4` 初稿包、`25cb91b` 知识内容修订版包）保持原样，**不是**当前最新源码的构建产物。
  3. **尚未执行 A06 断网新目录验收与 P40 实测下载/外链点验**：含中文/空格路径解压、端口冲突回退、断网加载、`P40` 实际点击下载 3 份 L1 语料及联网复核 4 项官方外链，均留待 A05/A06 执行。
  4. **尚未执行第五阶段真实课堂与目标环境终验**：`960×540` 仅属缩屏压力测试，不代表真实教室后排投影可读性；首次使用 Dify 的普通成员账号权限（建应用/库、读共享 B 库、调模型、引用与交接）、目标电脑离线播放与双屏讲者模式、40 分钟实操、100 分钟全场预演以及新草稿发布、导出与跨环境复现均保留为未验项。

## 八、独立评审与排版冻结决定

L01–L08 已通过阶段评审，排版主体冻结（4c17b60），进入 A01–A07；P33 按 A01-R01 在入场恢复精确按钮名称“申请续借”，仅局部回归，不重新开启排版。原报告统计说明保留：P36-0 底栏实际为“上游语料或检索句失真时，调优下游难以纠偏；改动须绑定复测用例，多变量同改不作单归因。”；P32-1 的 p32-empty.jpg 约299×308→420×433 指裁切前整图变换边界，实际可见窗口约300×114→386×115，+40% 指比例提升而非屏幕面积增幅。14px 是逻辑字号检测门槛，真实投影仍待验收。详见[全稿排版评审与动画播放实施方案](../沙龙第四阶段4.7全稿排版评审与动画播放实施方案.md)，本轮评审未重新执行构建、CDP 或离线播放。
