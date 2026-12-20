# Dify 沙龙 4.7 · G4 局部修正与技术绘图 G5（P27–P34 实验证据与分析图）实施与验收记录

**前序源码基线**：[f46059f](https://github.com/xupengfeng/Dify_salong/commit/f46059fd54a2c08dc1d451b44a0982d5d4614c1d)（[3f8be9c](https://github.com/xupengfeng/Dify_salong/commit/3f8be9cdc7f00de469a02c0da593b4e6da965688)） · **方案与复核基线**：[40fc610](https://github.com/xupengfeng/Dify_salong/commit/40fc61072f19ef631b6d2a2948be6b3339b8ec89)（[2781ee0](https://github.com/xupengfeng/Dify_salong/commit/2781ee07740554dc7bdc4dd687fa9f0079f5c460)） · **文字与知识冻结基线**：[478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f)  
**执行依据**：[4.7 G4 绘图评审与 G5 实施方案](../沙龙第四阶段4.7G4绘图评审与G5实施方案.md) · [4.7 文字专项评审与技术绘图实施方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md) · [V01–V16 实测记录](../runs/2026-12-15-p29-p34/README.md) · [脱敏运行数据](../runs/2026-12-15-p29-p34/runs.json)

本批次以远端 `main` 最新基线 `40fc610` 为起点，按既定顺序依次完成 **步骤 0（P19、P20、P21、P38 落实 G4-R01–R04 局部修正，共 17 态）** 与 **步骤 1–4（G5 八页实验证据图 P27–P34 精修重构并落实 T04/T05，共 24 态）**，变更页基准合计 **41 个投影状态**。全稿继续保持 **40 页、84 次页内揭示、124 个投影状态** 及知识与文字冻结主干；严守实验证据原则（零新增 AI 生成界面或仿真 UI，全部原生 Dify 截图保持只读不变，仅新增 3 份来自本仓实测台账的字节一致原图至 `public/practicum/`，并配合可编辑矢量标注、连线与经核对的原文/实测数据转录）。完成后重点图形累计达到 **23 / 23 页（100%）**。

---

## 一、步骤 0：G4 遗留局部修正落实（G4-R01–R04）

保留 G4 四页已通过阶段评审的主体构图、独立场景限定与原有 5/4/5/3 态揭示结构，仅落实四项最小必要技术语义修正并同步 `slides.md` 讲者备注。

| 编号 | 页面 | 修订落实详情 | 对应源码 |
| --- | --- | --- | --- |
| G4-R01 | P19 `step 0–2` | 统一模型侧输入契约与时区标准化解析链：`step 0` 将模型侧 Schema 示意参数标为“日期表达（可相对）”并显式注明“运行环境按时区将相对日期标准化为具体日期并校验后再发往服务端”；`step 1` 第②步明确标注“返回语义调用请求（A301，明天 15:00–16:00）”及“仅未校验执行意图，日历服务尚未执行”；`step 2` 第③步改为“按时区转具体日期、校验参数与读权限后查询”，不将未校验模型输出等同于有效服务端请求；同步更新 P19 备注。 | [ToolSequence.vue](../../materials/slidev-v2/components/ToolSequence.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G4-R02 | P20 `step 1–3` | 左侧预设决策树明确将“空闲 / 已占用”限定为“查询成功且状态有效（有效状态：空闲 / 已占用）”，并在底部增补紧凑的“异常出口 C：调用失败 / 无有效状态 → 告知未知、按预设异常处理（与 P19 一致：不推荐空闲，也不将失败映射为已占用）”；将 `step 1` 底部选型说明改为“适合执行路径明确、流程可审计、需控制成本与边界的任务（含模型节点仍不保证输出确定性）”；保持左右等权、原有四态及受控反馈闭环；同步更新 P20 备注。 | [DecisionPaths.vue](../../materials/slidev-v2/components/DecisionPaths.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G4-R03 | P21 `step 1、3` | 收敛 `step 1` 查询改写阶段结论为“三项关键业务条件均已保留，本项检查未发现条件丢失”，并明示局部条件检查不排除其他改写语义偏差；在 `step 3` 模型实际输入面板下新增明确界定“图示为回答模型输入的消息布局示例节选，非完整真实 API 载荷”；末态继续保留“最早可观察矛盾”与 A03 限定，不声称唯一根因；同步更新 P21 备注。 | [AnswerTrace.vue](../../materials/slidev-v2/components/AnswerTrace.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G4-R04 | P38 `step 0–2` | 保留上轨检查点 ④“服务端校验与落库”与“请求提交 ≠ 实际落库”；将下部三路分支起点从“服务端提交判定”改为“提交后结果核验（应用端观察）· 三类重点结果（非穷举）”；明确“已确认成功（取得可信回执）”“已确认冲突（取得冲突返回）”属于应用端取得可信结果后的判断，而虚线分支“超时 · 结果未知（未获可信结果）”属于调用方观察态（≠ 失败，可能与服务端实际成功或失败并存，不当作服务端第三种业务判定）；保持查权威记录、不盲重发及条件化幂等说明；同步更新 P38 备注。 | [BookingTransfer.vue](../../materials/slidev-v2/components/BookingTransfer.vue) · [slides.md](../../materials/slidev-v2/slides.md) |

### G4 局部修正前后对照（P19、P20、P21、P38，共 17 态）

| 页面与状态 | 修正前（G4 · `f46059f`） | 修正后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| P19 `step 0`–`step 4` | [g4/p19-0.jpg](../slidev-v2-4.7-g4/renders/p19-0.jpg) · [g4/p19-2.jpg](../slidev-v2-4.7-g4/renders/p19-2.jpg) | [p19-0](renders/p19-0.jpg) · [p19-1](renders/p19-1.jpg) · [p19-2](renders/p19-2.jpg) · [p19-3](renders/p19-3.jpg) · [p19-4](renders/p19-4.jpg) | [960/p19-0](renders/960x540/p19-0.jpg) · [960/p19-1](renders/960x540/p19-1.jpg) · [960/p19-2](renders/960x540/p19-2.jpg) · [960/p19-4](renders/960x540/p19-4.jpg) |
| P20 `step 0`–`step 3` | [g4/p20-1.jpg](../slidev-v2-4.7-g4/renders/p20-1.jpg) · [g4/p20-3.jpg](../slidev-v2-4.7-g4/renders/p20-3.jpg) | [p20-0](renders/p20-0.jpg) · [p20-1](renders/p20-1.jpg) · [p20-2](renders/p20-2.jpg) · [p20-3](renders/p20-3.jpg) | [960/p20-1](renders/960x540/p20-1.jpg) · [960/p20-3](renders/960x540/p20-3.jpg) |
| P21 `step 0`–`step 4` | [g4/p21-1.jpg](../slidev-v2-4.7-g4/renders/p21-1.jpg) · [g4/p21-3.jpg](../slidev-v2-4.7-g4/renders/p21-3.jpg) | [p21-0](renders/p21-0.jpg) · [p21-1](renders/p21-1.jpg) · [p21-2](renders/p21-2.jpg) · [p21-3](renders/p21-3.jpg) · [p21-4](renders/p21-4.jpg) | [960/p21-1](renders/960x540/p21-1.jpg) · [960/p21-3](renders/960x540/p21-3.jpg) · [960/p21-4](renders/960x540/p21-4.jpg) |
| P38 `step 0`–`step 2` | [g4/p38-0.jpg](../slidev-v2-4.7-g4/renders/p38-0.jpg) · [g4/p38-2.jpg](../slidev-v2-4.7-g4/renders/p38-2.jpg) | [p38-0](renders/p38-0.jpg) · [p38-1](renders/p38-1.jpg) · [p38-2](renders/p38-2.jpg) | [960/p38-0](renders/960x540/p38-0.jpg) · [960/p38-1](renders/960x540/p38-1.jpg) · [960/p38-2](renders/960x540/p38-2.jpg) |

---

## 二、G5 原图查证与原生实测素材溯源台账

### 2.1 第三方参考原件实测查证表（17/19 项本机核验通过，2 项失败如实记录并采用已核验替代范式）

所有第三方原件均仅在会话临时工作区下载、计算 SHA-256 并通过 PyMuPDF 渲染目标物理页目视查证，未上传或打包至公开仓库。

| 编号 | 对应页码 | 原版定位与核验物理页 | 本机实测 SHA-256（前 12 位） | 核验状态与借鉴 / 替代依据 |
| --- | --- | --- | --- | --- |
| D04 | P31 | [台大机器学习 2025 introduction.pdf](https://speech.ee.ntu.edu.tw/~hylee/ml/ml2025-course-data/introduction.pdf) 第 22 页 | `ed28de620b0a` | **一致 · 已目视核验**：借鉴按会话与轮次区分发言内容并同步标注机制的阅读方式，去掉卡通角色与外部品牌，用于 P31 三会话隔离对照。 |
| D05 | P29、P30、P32 | [CMU 15-445 08-indexes1.pdf](https://15445.courses.cs.cmu.edu/fall2024/slides/08-indexes1.pdf) 第 39、42、46 页 | 本轮拉取失败（TLS EOF / schannel exit=35） | **如实记录失败 · 已采用替代范式**：沿用已核验的 `D06` 第 26 页（固定底图移动焦点）与 `R04-routing/chaining`（互斥出口与中间关卡门控），不阻塞实验图实施。 |
| D06 | P32、P33 | [Stanford CS231n L2](https://cs231n.stanford.edu/slides/2025/lecture_2.pdf) 第 26 页 | `191488d0a96f` | **一致 · 已目视核验**：借鉴左侧固定证据底图、右侧同高对应解析的布局，用于 P33 固定 V14 同轮答复配对两处原文及 P32 固定判空分支图。 |
| D07 | P31、P34 | [USENIX SREcon25 Americas](https://www.usenix.org/system/files/sre25amer_slides-flemming.pdf) 第 7、23 页 | `b42bb058764d` | **一致 · 已目视核验**：第 7 页原句与变更字段上下对齐用于 P31 的 V09→V10 继承/更新对比；第 23 页按事件归因思路用于 P34 正常边界与运行失败分层。 |
| D09 | P29、P30 | [UDIT Version Control with Git](https://zenodo.org/records/15249967/files/Version%20Control%20with%20Git.pdf) 第 51、60 页 | `f5d5b00b2474` | **一致 · 已目视核验**：借鉴演示结果与可检验检查点分离的实操页节奏，用于 P29 四节点最小验收与 P30 预测单次短路径。 |
| D10 | P34 | [OpenIntro os3_slides_05.pdf](https://openintro.org/go/?id=os3_slides_05) 第 55 页 | `842c269af9d8` | **一致 · 已目视核验**：借鉴题干位置稳定、以明确标签区分结论而非单靠颜色的范式，用于 P34 前两态边界验证与终态分类表。 |
| D11 | P27 | [WICSA 2012 forces-wicsa-2012.pdf](https://web.mit.edu/richh/www/writings/slides/forces-wicsa-2012.pdf) 第 46、47 页 | `9a9cf4535fe4` | **一致 · 已目视核验**：借鉴对照表先定位对象行/列再落点核验的读法，去掉正负评级符号，用于 P27 同题三列同尺度对照与 P28 排名矩阵。 |
| D12 | P28 | [WWDC18 Session 708 Core ML](https://devstreaming-cdn.apple.com/videos/wwdc/2018/708ax570wjtpxze/708/708_whats_new_in_core_ml_part_1.pdf) 第 77 页 | `2eb9a8fcea03` | **一致 · 已目视核验**：借鉴等尺度实测标本并置配下方独立指标读法的构图，用于 P27 三库证据并置与 P28 保留输入配置再呈结果矩阵。 |
| D13 | P27、P28、P33 | [rstudio::conf 2022 04_data_communication.pdf](https://rstudio-conf-2022.github.io/ggplot2-graphic-design/materials/04_data_communication.pdf) 第 85–87 页 | 本轮超时未下完（59.8 MB 超时） | **如实记录失败 · 按方案替代**：依《G4 评审与 G5 方案》约定，以已核验的 `D11` 矩阵定位、`D12` 同尺度标本并置、`D06` 同高配对、`R07` 追踪/数据集分工与 `R18` 召回/重排范式替代。 |
| R03 | P29 | [AWS AIM341-S](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/aim/AIM341-S_How-to-build-a-real-time-gen-AI-app-with-AWS-Confluent-and-Anthropic-sponsored-by-Confluent.pdf) 第 22 页 | `483fe2640357` | **本机核验留档 · 已目视核验**：借鉴运行时查询同时沿检索与生成两条线进入回答模型的拓扑，用于 P29 `step 1` 变量传递链。 |
| R04（路由） | P30 | [Anthropic Routing](https://assets.claude.com/65050af354d6cb7a930735dc3c6f6e693b9385a4.png) | `9405b5b96ec8` | **本机核验留档 · 已目视核验**：直接借鉴“实线表示本轮选中出口、虚线表示未执行互斥出口”的视觉语法，用于 P30 `step 1–3` 互斥路径高亮。 |
| R04（关卡） | P32 | [Anthropic Prompt Chaining](https://assets.claude.com/430f593e41769039c477d3e4d6222dc9ad304816.png) | `89a8a16789ec` | **本机核验留档 · 已目视核验**：借鉴中间 Gate 节点分出 Pass / Fail 两条路径的读法，用于 P32 条件分支 `IF: []` 与 `ELSE: 非空` 的确定性路径图。 |
| R05 | P27 | [Talk to your Data slide_32.jpg](https://files.speakerdeck.com/presentations/4102a4e78cdd4eab88b91101e226df55/slide_32.jpg) | `19ddadc43b3b` | **本机核验留档 · 已目视核验**：借鉴文档切块后脱离上下文的风险表达，落到 P27 A 库“同上”与 A′/B 库“普通图书”完整性对照。 |
| R07 | P27、P28、P33 | [Langfuse Overview PDF](https://static.langfuse.com/langfuse_overview_oct_25_24.pdf) 第 5、12 页 | `d8f2e148134a` | **本机核验留档 · 已目视核验**：第 5 页单次输入输出详情用于 P33 同轮引用核对，第 12 页成组样例核验思路用于 P28 两题三配置矩阵（声明未接入 Langfuse）。 |
| R15 | P31 | [CANARD EMNLP 2019 D19-1605.pdf](https://aclanthology.org/D19-1605.pdf) 第 1 页图 1、第 3 页表 2 | `d983ddf8b0b1` | **一致 · 已目视核验**：借鉴图 1 原始追问与独立改写句并置高亮补入词，以及表 2 将“语义改变（Changed Meaning）”反例与合格改写垂直对照的范式，用于 P31 V05/V08/V10 会话对齐图。 |
| R18（双图） | P28 | [InformationRetrieval.png](https://raw.githubusercontent.com/huggingface/sentence-transformers/main/docs/img/InformationRetrieval.png) / [CrossEncoder.png](https://raw.githubusercontent.com/huggingface/sentence-transformers/main/docs/img/CrossEncoder.png) | `36aa9b103383` / `085b4c169bb7` | **一致 · 已目视核验**：借鉴检索与重排成对打分两阶段分工，用于在 P28 明确重排对已有候选重排但不自动解决业务条件相反。 |
| R20（双图） | P32、P34 | [waterfall-trace.svg](https://opentelemetry.io/img/waterfall-trace.svg) / [jaeger-trace-view.png](https://opentelemetry.io/docs/demo/screenshots/jaeger-trace-view.png) | `ac894fcf4cd1` / `99ab648cffc8` | **一致 · 已目视核验**：借鉴以单次运行步骤序列定位执行环节的读法，用于 P32 V12 6 步实证与 P34 V15（7 步）/ V16（3 步）执行路径条（不接入或虚构 OTel/耗时）。 |

### 2.2 本轮新增复制至 `public/practicum/` 的原生实机截图溯源表（零修改、字节一致）

原始台账 `docs/runs/2026-12-15-p29-p34/media/` 全程保持只读未改动；本轮仅按方案需用将 3 张既有实机原图按原字节复制到课件公共目录并在 `labImages.js` 登记精确像素尺寸：

| 文件名 | 源台账路径 | 实测运行编号 | 像素尺寸 | SHA-256（前 12 位，源/目标一致） | 使用页面与裁切范围（`viewBox`） |
| --- | --- | --- | --- | --- | --- |
| `p31-first-answer.jpg` | `docs/runs/2026-12-15-p29-p34/media/p31-first-answer.jpg` | V05（S05） | `356 × 671` | `dbd209495e4f` | P31 `step 0`（`[0, 326, 356, 276]`，等比展示同次提前举例答复） |
| `p31-clarify.jpg` | `docs/runs/2026-12-15-p29-p34/media/p31-clarify.jpg` | V08（S07） | `356 × 445` | `f0b9623aa50a` | P31 `step 1`（`[0, 258, 356, 185]`，等比展示同次只追问答复） |
| `p32-empty-run.jpg` | `docs/runs/2026-12-15-p29-p34/media/p32-empty-run.jpg` | V12（S10） | `356 × 419` | `f6d2dae2da69` | P32 `step 1`（`[0, 85, 356, 334]`，与 `p32-empty.jpg` 成对证明 6 步跳过回答 LLM） |

另对 P28 其余 4 份历史 B 库召回原图（`materials/slidev/captures/p17-semantic-reserved.jpg`、`p17-keyword-reserved.jpg`、`p17-keyword-free.jpg`、`p17-rerank-free.jpg`）逐图目视核验，确认全部 6 次召回的前三顺次均为 `Chunk-03（甲）→ Chunk-04（乙）→ Chunk-05（第二节）`，无逾期条款丙。

---

## 三、G5 八页实验证据图逐页精修记录（P27–P34，含 T04/T05）

全部八页统一升级为 `1280 × 720` 精确矢量画布与等比例只读原生截图组合，零失真裁切、零覆盖原图关键字段、零跨运行拼接；每页保持原有揭示次数（2/3/3/4/4/3/2/3 态，共 24 态）。

### 3.1 P27 · 三库同题召回对照与片段完整性（2 态；[CompareLibraries.vue](../../materials/slidev-v2/components/CompareLibraries.vue)）

- **构图与核心落实**：固定同题题干与三列等尺度槽位（首态右列保留中性占位，揭示 B 库时 A/A′ 零水平跳动）；原图（`17-a.jpg`、`p17-a-prime.jpg`、`17-b.jpg`）下方显式配对**经核对的 L1 原文转录盒**（标明 `guide-original.md` / `guide-clean.md` 补全被界面截断的办理方式文字，绝不改截图），直观对照红标“同上”与蓝标“普通图书”；全页不画分数条长，严格保留 A→A′ 同步变更清洗与分段不拆贡献、向量分（0.81）与混合分（0.73）不跨策略横比的边界声明。

| 状态 | 基线图（text-polish） | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（A vs A′ 完整性对照） | [kr/p27-0.jpg](../slidev-v2-4.7-knowledge-review/p27-0.jpg) | [renders/p27-0.jpg](renders/p27-0.jpg) | [960/p27-0.jpg](renders/960x540/p27-0.jpg) |
| `step 1`（并入 B 库 · 三列等尺度对照） | [text-polish/p27-1.jpg](../slidev-v2-4.7-text-polish/renders/p27-1.jpg) | [renders/p27-1.jpg](renders/p27-1.jpg) | [960/p27-1.jpg](renders/960x540/p27-1.jpg) |

### 3.2 P28 · 检索排序策略对照实验（3 态；[RankingEvidence.vue](../../materials/slidev-v2/components/RankingEvidence.vue)）

- **构图与核心落实**：顶部固定 B 库、Top K=3、阈值关闭、n=2 与第 3 项为第二节的前提横条；`step 0` 左置 `p17-rerank-settings.jpg` 及三配置列表、右置两道原题与目标条款并标明措辞差异；`step 1` 放大 `p17-rerank-reserved.jpg` 并以水平连线同高配对第 1 名甲（条件相反）与第 2 名乙（适用目标）的原文转录，明确 `0.95 / 0.90` 展示分仅属该图不跨配置比较；`step 2` 以两题×三配置目标名次矩阵为核心，展示 `Hit@1 = 1/2`、`Hit@3 = 2/2`、Top 3 顺次及“截看首位 ≠ 重设 K=1 重跑”“n=2 不推总体优劣”等口径。二轮目视精修消除 `step 0` 面板标题与文件名重叠及右卡边距过紧问题。

| 状态 | 基线图 | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（配置原图与两道固定原题） | [kr/p28-0.jpg](../slidev-v2-4.7-knowledge-review/p28-0.jpg) | [renders/p28-0.jpg](renders/p28-0.jpg) | [960/p28-0.jpg](renders/960x540/p28-0.jpg) |
| `step 1`（已预约题相反条款连线对照） | [kr/p28-1.jpg](../slidev-v2-4.7-knowledge-review/p28-1.jpg) | [renders/p28-1.jpg](renders/p28-1.jpg) | [960/p28-1.jpg](renders/960x540/p28-1.jpg) |
| `step 2`（完整排名矩阵与 Hit@K 口径） | [text-polish/p28-2.jpg](../slidev-v2-4.7-text-polish/renders/p28-2.jpg) | [renders/p28-2.jpg](renders/p28-2.jpg) | [960/p28-2.jpg](renders/960x540/p28-2.jpg) |

### 3.3 P29 · 最小 RAG 问答链配置与变量实证（3 态；[MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue)）

- **构图与核心落实**：`step 0` 展示 V01 原生四节点画布 `p29-graph.png` 并在正下方对齐四张变量交接卡；`step 1` 左置 `p29-query.jpg` 证明 `sys.query` 逐字一致，右置可编辑矢量变量传递链（原问与 `知识检索.result` 双路汇入回答 LLM）、两层检索参数（库内混合 0.7/0.3 K=3，节点 K=4，双层阈值关）及 `runs.json` 转录的 3 条候选五位小数分（`#3 0.72865 / #4 0.69210 / #5 0.55621`）；`step 2` 用编号连线配对同次答复 `p29-run.jpg` 与展开条款 `p29-clause.jpg`，明确区分库内片段 `#3` 与业务出处表一第 2 行，保留无账户读写及引用存在不自动证明正确的判据。

| 状态 | 基线图 | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（V01 原生四节点画布与变量接口） | [kr/p29-0.jpg](../slidev-v2-4.7-knowledge-review/p29-0.jpg) | [renders/p29-0.jpg](renders/p29-0.jpg) | [960/p29-0.jpg](renders/960x540/p29-0.jpg) |
| `step 1`（原问核验、变量传递链与候选台账） | [kr/p29-1.jpg](../slidev-v2-4.7-knowledge-review/p29-1.jpg) | [renders/p29-1.jpg](renders/p29-1.jpg) | [960/p29-1.jpg](renders/960x540/p29-1.jpg) |
| `step 2`（同次答复与展开原文配对） | [text-polish/p29-2.jpg](../slidev-v2-4.7-text-polish/renders/p29-2.jpg) | [renders/p29-2.jpg](renders/p29-2.jpg) | [960/p29-2.jpg](renders/960x540/p29-2.jpg) |

### 3.4 P30 · 意图分类路由与互斥执行路径（4 态；[IntentRouting.vue](../../materials/slidev-v2/components/IntentRouting.vue)）

- **构图与核心落实**：`step 0` 保留原生七节点画布 `p30-graph.png`，顶部醒目提示“画布 7 节点同时亮绿标是跨多次预览的累计状态，单次执行仅走三条互斥出口之一”；`step 1–3`（V02 代办 3 步 / V03 用法 3 步 / V04 规则 5 步）在左上角构建放大的问题分类器三路拓扑，借鉴 `R04` 用实蓝线高亮本轮实际路径、虚灰线标出“本轮未执行（不虚构下游结果）”，右侧配对各自原生实机轨迹与答复截图（`p30-action / help / rule.jpg` 及 `p30-source.jpg`），持续强调分类器本身调用模型、短分支仅省去下游检索与回答 LLM、分类不授业务权限。

| 状态 | 基线图 | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（七节点画布与累计状态警示） | [kr/p30-0.jpg](../slidev-v2-4.7-knowledge-review/p30-0.jpg) | [renders/p30-0.jpg](renders/p30-0.jpg) | [960/p30-0.jpg](renders/960x540/p30-0.jpg) |
| `step 1`（V02 代办 · CLASS 3 短路 3 步） | [kr/p30-1.jpg](../slidev-v2-4.7-knowledge-review/p30-1.jpg) | [renders/p30-1.jpg](renders/p30-1.jpg) | [960/p30-1.jpg](renders/960x540/p30-1.jpg) |
| `step 2`（V03 用法 · CLASS 2 短路 3 步） | [kr/p30-2.jpg](../slidev-v2-4.7-knowledge-review/p30-2.jpg) | [renders/p30-2.jpg](renders/p30-2.jpg) | [960/p30-2.jpg](renders/960x540/p30-2.jpg) |
| `step 3`（V04 规则 · CLASS 1 完整 5 步＋展开条款） | [text-polish/p30-3.jpg](../slidev-v2-4.7-text-polish/renders/p30-3.jpg) | [renders/p30-3.jpg](renders/p30-3.jpg) | [960/p30-3.jpg](renders/960x540/p30-3.jpg) |

### 3.5 P31 · 多轮追问的查询改写与提示词优化（4 态，落实 **T04**；[RewriteHistory.vue](../../materials/slidev-v2/components/RewriteHistory.vue) · [slides.md](../../materials/slidev-v2/slides.md)）

- **构图与核心落实**：改为按独立会话严格隔离对齐（`S05 · V05`、`S07 · V08`、`S08 · V09→V10`，互不拼接）：`step 0` 展示 V05 擅自新增“如何查询”任务并成对呈示同次原图 `p31-new.jpg`＋`p31-first-answer.jpg`；`step 1` 呈示两处提示同步收紧要点（声明非完整原始 Prompt、同步修改不单归因）与 V08 复测双证 `p31-new2.jpg`＋`p31-clarify.jpg`；`step 2` 对齐 S08 的 V09 首轮原题与 V10 送检句（绿字继承书种/到期/续借、蓝字覆盖预约状态），右侧配 `p31-history2.jpg` 并注明 `S06/V06→V07` 备查；`step 3` **全面落实 T04**，将 V10 拆为“① 查询改写 → ② 检索排序（#3 甲 `0.77527` / #4 乙 `0.69046` / #5 第二节 `0.56704`）→ ③ 条款业务适用性（乙仍第 2，回答依预约条件采用乙）”三个独立环节，右配 `p31-pair2.jpg` 与 B 库混合加权分来源声明（非 P18/P28 分）。二轮目视精修拓宽三个会话胶囊边框并右对齐五位小数分列。

| 状态 | 基线图 | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（S05 · V05 首次新会话偏差双证） | [kr/p31-0.jpg](../slidev-v2-4.7-knowledge-review/p31-0.jpg) | [renders/p31-0.jpg](renders/p31-0.jpg) | [960/p31-0.jpg](renders/960x540/p31-0.jpg) |
| `step 1`（双提示收紧与 S07 · V08 复测双证） | [kr/p31-1.jpg](../slidev-v2-4.7-knowledge-review/p31-1.jpg) | [renders/p31-1.jpg](renders/p31-1.jpg) | [960/p31-1.jpg](renders/960x540/p31-1.jpg) |
| `step 2`（S08 · V09→V10 历史继承与条件覆盖） | [kr/p31-2.jpg](../slidev-v2-4.7-knowledge-review/p31-2.jpg) | [renders/p31-2.jpg](renders/p31-2.jpg) | [960/p31-2.jpg](renders/960x540/p31-2.jpg) |
| `step 3`（T04 三环节分解与 V10 同次答复配对） | [text-polish/p31-3.jpg](../slidev-v2-4.7-text-polish/renders/p31-3.jpg) | [renders/p31-3.jpg](renders/p31-3.jpg) | [960/p31-3.jpg](renders/960x540/p31-3.jpg) |

### 3.6 P32 · 条件判空分支与条款适用性判定（3 态，落实 **T05**；[EvidenceGates.vue](../../materials/slidev-v2/components/EvidenceGates.vue) · [slides.md](../../materials/slidev-v2/slides.md)）

- **构图与核心落实**：顶部固定同一原问与“三次应用节点阈值均关 · 三次检索均成功”；左上构建十节点 `IF: [] / ELSE: 非空` 精确矢量条件分支图并逐态高亮，同时下方以独立红虚线框隔离“× 接口调用失败（如报错 / 401）不自动进入上方判空 IF 分支”；左下以 `runs.json` 实测转录呈现 V11/V12/V13 三条实际改写送检句的细微措辞差异并**全面落实 T05**（同步删除 `slides.md` 首段“仅库实例与库内阈值不同”，改为“原问相同、应用检索节点阈值均关闭；库实例、库内阈值和实际改写措辞存在差异，不量化阈值独立效应”）；右侧逐态展示 `p32-base.jpg`（V11）、成对双证 `p32-empty.jpg`＋`p32-empty-run.jpg`（V12，分别证明 `result: []` 与 6 步跳过回答 LLM）及 `p32-limit-only/title/run.jpg`（V13，分值标注于截图外侧零压图）。二轮精修消除 V12 证据 ② 标题与文件名重叠。

| 状态 | 基线图 | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（V11 · B 库非空 ELSE 7 步） | [kr/p32-0.jpg](../slidev-v2-4.7-knowledge-review/p32-0.jpg) | [renders/p32-0.jpg](renders/p32-0.jpg) | [960/p32-0.jpg](renders/960x540/p32-0.jpg) |
| `step 1`（V12 · 空数组 [] 与 6 步双证） | [kr/p32-1.jpg](../slidev-v2-4.7-knowledge-review/p32-1.jpg) | [renders/p32-1.jpg](renders/p32-1.jpg) | [960/p32-1.jpg](renders/960x540/p32-1.jpg) |
| `step 2`（V13 · 非空缺适用依据模型拒套用） | [text-polish/p32-2.jpg](../slidev-v2-4.7-text-polish/renders/p32-2.jpg) | [renders/p32-2.jpg](renders/p32-2.jpg) | [960/p32-2.jpg](renders/960x540/p32-2.jpg) |

### 3.7 P33 · 跨段多依据回答与原文核验（2 态；[CrossReference.vue](../../materials/slidev-v2/components/CrossReference.vue)）

- **构图与核心落实**：左侧固定 V14 同轮答复原图 `p33-cross.jpg`，外侧对齐放置 ①（蓝）/ ②（绿）编号锚点（零覆盖原图），用独立矢量连线将第一项结论（申请续借）连向右上 `#3 表一第 2 行`（`p33-apply.jpg`），次态揭示绿色连线将第二项结论（核对到期日）连向右下 `#5 第二节`（`p33-date.jpg`）；左侧底部警示单一文件标签 `guide-clean.md` 不可替代逐项原文核验，右下保留 `#4`（0.63625，相反条款不适用）与 `#5`（0.63607）界面同显 0.64 实测备查及入口指引不代表业务完成限定。

| 状态 | 基线图 | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（结论 ① → #3 表一第 2 行连线核验） | [kr/p33-0.jpg](../slidev-v2-4.7-knowledge-review/p33-0.jpg) | [renders/p33-0.jpg](renders/p33-0.jpg) | [960/p33-0.jpg](renders/960x540/p33-0.jpg) |
| `step 1`（双结论逐项配对与 #4/#5 备查） | [text-polish/p33-1.jpg](../slidev-v2-4.7-text-polish/renders/p33-1.jpg) | [renders/p33-1.jpg](renders/p33-1.jpg) | [960/p33-1.jpg](renders/960x540/p33-1.jpg) |

### 3.8 P34 · 边界测试与五类异常诊断矩阵（3 态；[BoundaryChecks.vue](../../materials/slidev-v2/components/BoundaryChecks.vue)）

- **构图与核心落实**：`step 0` 聚焦 V15（7 步规则链条＋三项条件核查与 `runs.json` 实际送检句＋`p34-missing.jpg` 洁净裁切）；`step 1` 聚焦 V16（3 步短路 vs 虚灰未执行环节＋`null` 与 `[]` 辨析＋分类不代鉴权提醒＋`p34-action.jpg`）；`step 2` 将五类统一诊断矩阵拆为两个视觉分明的分组容器——上方实线冷色调“**正常业务边界拦截（本批 V15 / V16 / V12 / V13）**”，经独立虚线分隔条隔离下方红虚线框“**运行调用失败（历史 HTTP 401 原图 `p17-original-401.png`）**”，明示本批未重演、仅凭 401 不断定唯一根因，并在底栏明确与 P21 单案追踪及 P36 跨案例通用排障的分工。

| 状态 | 基线图 | G5 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（V15 缺预约条件 7 步只追问） | [kr/p34-0.jpg](../slidev-v2-4.7-knowledge-review/p34-0.jpg) | [renders/p34-0.jpg](renders/p34-0.jpg) | [960/p34-0.jpg](renders/960x540/p34-0.jpg) |
| `step 1`（V16 代办请求 3 步短路） | [kr/p34-1.jpg](../slidev-v2-4.7-knowledge-review/p34-1.jpg) | [renders/p34-1.jpg](renders/p34-1.jpg) | [960/p34-1.jpg](renders/960x540/p34-1.jpg) |
| `step 2`（分组隔离的五类统一诊断矩阵） | [text-polish/p34-2.jpg](../slidev-v2-4.7-text-polish/renders/p34-2.jpg) | [renders/p34-2.jpg](renders/p34-2.jpg) | [960/p34-2.jpg](renders/960x540/p34-2.jpg) |

---

## 四、集中工程构建、双分辨率、穿字检测与交互验收结果

| 核验项 | 验收结果 | 实测详情 |
| --- | --- | --- |
| 生产构建与静态资源 | **通过** | 二轮精修后 `npm run build` 退出码 `0`（Vite `10.21 s`）；`0` 个 KaTeX 冗余字体；7 枚 `/art/p39-*.png`、`/evidence/models.jpg` 及新增 3 份原生只读运行截图完整打入 `dist/` |
| 结构与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页 / 84 次页内揭示 / 124 态**；40 页讲者备注 `[click]` 标记与 frontmatter `clicks` 偏差 `0` 处 |
| UnoCSS 与 SVG 字号规范 | **通过（0 冲突）** | 全部 12 个修改组件（P19–P21、P38、P27–P34）零无单位 SVG `font-size` 属性，统一使用带 `px` 单位的 CSS 声明 |
| 1280×720 全态几何与穿字检测 | **通过（0 异常）** | 12 个变更页全部 **41 个状态**（G4 修正 17 态＋G5 新精修 24 态）经无头 Edge CDP 全量扫描与两轮人工逐图目视复核，实现 `0` 处 HTTP 404、`0` 处越界、`0` 处文本重叠、`0` 处裸线条穿越文字；全部原生截图保持精确自然宽高比且目视无破图、无关键文字遮挡 |
| 960×540 缩屏验收 | **通过（0 异常）** | 覆盖 G5 全 24 态及 G4 修改重点态共 **36 张** `960×540` 缩屏图，均 `0` 越界、`0` 重叠、`0` 穿字，实机截图与原文/实测转录文字清晰可读 |
| 相邻与保护页无回归核验 | **通过（0 异常）** | 实测渲染全部 10 个相邻/保护页（[P16](renders/adj-p16-2.jpg)、[P18](renders/adj-p18-3.jpg)、[P22](renders/adj-p22-1.jpg)、[P23](renders/adj-p23-2.jpg)、[P26](renders/adj-p26-1.jpg)、[P35](renders/adj-p35-1.jpg)、[P36](renders/adj-p36-1.jpg)、[P37](renders/adj-p37-4.jpg)、[P39](renders/adj-p39-1.jpg)、[P40](renders/adj-p40-0.jpg)），均 `0` 越界、`0` 重叠、`0` 穿字；P23 P0 布局、P37 选型矩阵、P39 闭环图与 P40 K09 锚定完好无回归 |
| 键盘前翻与回退验收 | **通过（12/12）** | 无头 Edge CDP 实测 `ArrowRight` / `ArrowLeft` 全程步进与回退：P19（`0↔4`）、P20（`0↔3`）、P21（`0↔4`）、P38（`0↔2`）及 P27（`0↔1`）、P28（`0↔2`）、P29（`0↔2`）、P30（`0↔3`）、P31（`0↔3`）、P32（`0↔2`）、P33（`0↔1`）、P34（`0↔2`）全部状态互异（`distinct=true`）且完全可逆（`reversible=true`） |
| 历史交付与工作区隔离 | **完整保留** | 原 `3e9efe4` 初稿包、`25cb91b` 知识版包、`478b3d6` 文字专项图册、G1–G4 验收图册、`docs/runs/` 真实实验证据只读原件及本地 6 个环境/部署文件与 `.mineru-service.lock` 均保持隔离未混入提交 |

---

## 五、阶段进度与后续批次衔接

- **当前重点图形进度**：已完成 G1（P39、P24，含 G1-R01–R06）、G2（P04、P06、P08、P10，含 G2-R01–R04）、G3（P14–P18，含 T01/T02 与 G3-R01–R04）、G4（P19–P21、P38，含本轮落实的 G4-R01–R04）及 G5（P27–P34，含 T04/T05），累计完成重点图形 **23 / 23 页（100%）**。
- **下一批次**：待 G5 专项评审确认后，按[技术绘图总方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md)进入 **G6（17 页常规核查，不计入 23 页重点图形分母，落实 T03：P25“本机已有配置，普通成员权限须另行核验”）**，随后统一开展全稿页面排版与动画播放专项。
- **未验项边界声明**：本轮本机生产构建、双分辨率几何与穿字检测及 CDP 键盘验证不替代第五阶段的实际教室后排投影可读性、目标电脑离线播放、真人讲授与实操耗时、普通成员权限及新草稿发布交接验收。

## 六、后续专项评审（原制作记录保留）

G5 已通过阶段评审，G4-R01–R04 与 T04/T05 已复核关闭；重点图形 23/23 完成。交付反馈摘要中的个别运行编号和结论与实际仓库证据不符，已在[4.7 G5 绘图评审与 G6 实施方案](../沙龙第四阶段4.7G5绘图评审与G6实施方案.md)中纠偏，以原始台账为准，不反向改实验记录。G5-R01–R03 随 G6 局部修正，G6 17 页常规核查及 T03 仍待执行。本次评审不等于后续实施或课堂验收。
