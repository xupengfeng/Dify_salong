# Dify 技术沙龙第四批手绘对照图册

[手绘专项方案](../沙龙第四阶段手绘风格融合专项方案.md) · [第三批对照](../slidev-v2-sketch-batch3/README.md) · [第二批对照](../slidev-v2-sketch-batch2/README.md)

四页共 15 个画面。左侧为 `ec439cf` 对应页面的原版，右侧为手绘优化版。每张图保留两幅 1280 × 720 原尺寸截图，点图可查看原图。本批作为收口微调，补齐自回归回环、公式批注引线与最后几处跨栏空心引导箭头的笔触统一，其余技术骨架、数据柱形、实机截图与表格严格保留原样。

| 页面 | 重点画面 | 建议核对 |
| --- | --- | --- |
| [P08 Token 与自回归](#p08) | Step 2、Step 3、Step 4 | 顶部回环弧线与 P07/P39 风格一致，公式 5 条微弧引线圆点仍精准落于符号上，概率柱形与分词尺不变 |
| [P10 上下文窗口](#p10) | Step 0、Step 3 | Context 字段→系统槽位引导箭柔化且保留穿框白底缺口，单线外框与 P04 呼应，内部角色槽位不变 |
| [P28 排序对照实验](#p28) | Step 1 | 重排截图→右侧两条解说的引导箭与 P02/P33 统一，Step 0/2 逐像素不变 |
| [P29 最小 RAG 问答链](#p29) | Step 2 | 助手回答→引用原文的蓝色引导箭与 P33 统一，上方四节点流程与虚线变量读取及 Step 0/1 逐像素不变 |

<a id="p08"></a>

## P08　Token 编码与自回归生成机制

**Step 0–1**　分词编码与对齐标尺严格保持精确，与原版逐像素一致。

[![P08 Step 0 原版与手绘版](pairs/p08-step0.png)](pairs/p08-step0.png)

[![P08 Step 1 原版与手绘版](pairs/p08-step1.png)](pairs/p08-step1.png)

**Step 2**　顶部虚线自回归回环改为舒展弧线与开口箭尖，右侧 Softmax 公式三条引线改为微弧钢笔引线。

[![P08 Step 2 原版与手绘版](pairs/p08-step2.png)](pairs/p08-step2.png)

**Step 3**　顶部回环转焦点蓝实线，链式法则两条引线微弧指向待选 Token 与前缀序列。

[![P08 Step 3 原版与手绘版](pairs/p08-step3.png)](pairs/p08-step3.png)

**Step 4**　回环退灰虚线，右侧概率与事实对照区保持原样。

[![P08 Step 4 原版与手绘版](pairs/p08-step4.png)](pairs/p08-step4.png)

<a id="p10"></a>

## P10　上下文组织与容量约束

**Step 0**　最外层 `Context Window` 采用单线轻笔触轮廓，左侧 `Dify Context 字段` 指向 `system` 槽位的引导箭改为微弧蓝钢笔箭。

[![P10 Step 0 原版与手绘版](pairs/p10-step0.png)](pairs/p10-step0.png)

**Step 1–2**　仅最外层单线容器微柔化，会议记录 A/B 卡片、正交连线与消息槽位保持原样。

[![P10 Step 1 原版与手绘版](pairs/p10-step1.png)](pairs/p10-step1.png)

[![P10 Step 2 原版与手绘版](pairs/p10-step2.png)](pairs/p10-step2.png)

**Step 3**　借阅助手检索结果指向 `system` 内 `Context` 槽的蓝箭柔化，历史消息正交连线与角色结构不变。

[![P10 Step 3 原版与手绘版](pairs/p10-step3.png)](pairs/p10-step3.png)

<a id="p28"></a>

## P28　检索排序策略对照实验

**Step 0 / Step 2**　配置图与结果对照表与原版逐像素一致。

[![P28 Step 0 原版与手绘版](pairs/p28-step0.png)](pairs/p28-step0.png)

**Step 1**　重排截图指向第 1 名（甲）与第 2 名（乙）的两根空心块箭改为灰/蓝微弧手绘引导箭。

[![P28 Step 1 原版与手绘版](pairs/p28-step1.png)](pairs/p28-step1.png)

[![P28 Step 2 原版与手绘版](pairs/p28-step2.png)](pairs/p28-step2.png)

<a id="p29"></a>

## P29　最小 RAG 问答链配置与变量实证

**Step 0–1**　四节点工作流、虚线变量读取线与实机片段对照表与原版逐像素一致。

[![P29 Step 0 原版与手绘版](pairs/p29-step0.png)](pairs/p29-step0.png)

[![P29 Step 1 原版与手绘版](pairs/p29-step1.png)](pairs/p29-step1.png)

**Step 2**　“助手的回答”指向“回答引用的原文（片段 #3）”的蓝色粗空心箭改为与 P33 一致的微弧手绘引导箭。

[![P29 Step 2 原版与手绘版](pairs/p29-step2.png)](pairs/p29-step2.png)

## 本机复核记录

- **双分辨率差异核对**：`1280×720` 与 `960×540` 下 15/15 态全部符合预期（9 态预期手绘变化，P08 Step 0–1、P28 Step 0/2、P29 Step 0–1 共 6 态与原版逐像素一致）。
- **往返与重载稳定性**：4 页全部通过前进至末态再逐步回退至首屏及重载像素一致性校验（`step0=true | max-reload=true`）。
