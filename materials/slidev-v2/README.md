# Dify 与大模型应用开发（实验场景版）

本课以图书馆借阅助手为例，包含五章和资源索引。画布为 1280 × 720，共 40 页、84 次页内展开，合计 124 个画面。橙色人物代表读者，蓝色机器人代表助手。实验按场景和检索结果展示，讲者可用备注中的运行编号回查[实测记录](../../docs/runs/2026-12-15-p29-p34/README.md)。

| 下载 | 用途 | SHA-256 |
| --- | --- | --- |
| [124 页分步演示版 PPTX](../Dify技术沙龙-124页分步演示版-实验场景版.pptx?raw=true) | 每一步单独成页，附当步讲者备注 | `ad084c75e75faf1c7d55051fd3978b112c0cd6070c5067b8414413de75ac9890` |
| [40 页完整画面版 PPTX](../Dify技术沙龙-40页完整画面版-实验场景版.pptx?raw=true) | 每页展示最后一步，附整页讲者备注 | `b925421451c14931bb9958b41219842a8f0144f6131cae688afc86b21bedb3d2` |
| [Slidev 离线播放包 ZIP](../Dify技术沙龙-Slidev离线播放包-实验场景版.zip?raw=true) | 支持分步播放和讲者模式，含三份实验语料 | `5e6d645e6b93cabb492e050fa875bc8a140ebb9123eeb9e4f55b2a1e47e0c302` |

两版 PPTX 使用 1920 × 1080 的静态画面，末页列出 3 篇 Dify 官方文档、5 篇论文和 2 篇技术博客，均可点击打开原文。要编辑课件，请修改本目录的 Slidev 源稿和组件。两版均已在本机 PowerPoint 中核对末页画面及 10 个链接的目标地址。目标电脑离线双屏、后排投影和课堂预演仍待现场验证。

## 播放

完整解压上方的实验场景版 ZIP。在安装 Node.js 22.12.0 或兼容版本的 Windows 电脑上双击 `播放.cmd`，或在解压目录运行 `node play.mjs`（加 `--no-open` 可仅启动服务）。播放预构建版本无需安装 npm 依赖、无需联网、也无需启动 Dify。请通过本机服务读取页面，直接双击 `dist/index.html` 无法加载正确路径。

- 播放器只监听本机。默认使用 `http://127.0.0.1:4174/1`，若端口占用则自动另选，以终端显示的地址为准。按右键推进一步，左键回退，F11 可切换浏览器全屏。
- 讲者在同一浏览器打开终端显示的 `/presenter/1`，将投影页放到第二屏。控制台可看备注、当前页和下一步。讲者与听众共用同一构建文件，备注不含私密信息。
- 章节入口为 `/1`、`/8`、`/22`、`/25`、`/36`。直接查看新增内容可打开 `/22` 与 `/presenter/22`。在 `/40` 查看课后资源，打开原文需联网。三份 L1 实验语料保留在解压后的 `dist/practicum` 目录中。
- 将终端保持开启，结束时按 Ctrl+C。命令行加 `--no-open` 可只启动服务。

[4.7 知识内容修订版审阅图册（40 页 / 124 态）](../../docs/slidev-v2-4.7-knowledge-review/README.md) · [历史 40 页初稿审阅图册](../../docs/slidev-v2-p01-p40/README.md) · [4.7 知识专项评审与分批修订实施方案](../../docs/沙龙第四阶段4.7知识专项评审与分批修订实施方案.md) · [讲者窗口示例](../../docs/slidev-v2-4.7-knowledge-review/p31-presenter.jpg)

| 内容 | 画面 | 知识修订版入口 |
| --- | ---: | --- |
| P01–P07 平台认知 | 18 | [平台与选型](../../docs/slidev-v2-4.7-knowledge-review/README.md#platform) |
| P08–P21 核心技术 | 54 | [模型与会话](../../docs/slidev-v2-4.7-knowledge-review/README.md#model) · [RAG](../../docs/slidev-v2-4.7-knowledge-review/README.md#rag) · [工具与可靠性](../../docs/slidev-v2-4.7-knowledge-review/README.md#tools) |
| P22–P24 应用设计 | 9 | [业务范围与架构](../../docs/slidev-v2-4.7-knowledge-review/README.md#design) |
| P25–P35 智能问答实战 | 30 | [实验与验收](../../docs/slidev-v2-4.7-knowledge-review/README.md#lab) |
| P36–P39 总结与迁移 | 12 | [技术选型和预约场景](../../docs/slidev-v2-4.7-knowledge-review/README.md#transfer) |
| P40 资源索引 | 1 | [材料与出处](../../docs/slidev-v2-4.7-knowledge-review/README.md#resources) |

历史初稿与阶段播放包原样保留：[40 页初稿（3e9efe4）](../Dify技术沙龙-P01-P40初稿播放包.zip)、[7 页](../Dify技术沙龙-第一章Slidev试制版.zip)、[13 页](../Dify技术沙龙-P01-P13播放包.zip)、[18 页](../Dify技术沙龙-P01-P18播放包.zip)和 [21 页](../Dify技术沙龙-P01-P21播放包.zip)。

## 编辑

以本目录为工作目录，用 Node.js 22.12.0 和 npm 10.9.0 验证。安装依赖需要可用的 npm 源或本地缓存。

```sh
npm ci
npm run dev
npm run build
npm run play
```

开发预览和成品播放分开运行。修改后先结束开发服务，再构建需要交付的版本。成品文件生成到本目录的 `dist/`。源稿、布局和各页组件提交到仓库，构建产物随播放包提供。

| 位置 | 用途 |
| --- | --- |
| [slides.md](slides.md) | 画布配置、页序、点击数、讲者备注和翻页提示 |
| [layouts/lecture.vue](layouts/lecture.vue) · [style.css](style.css) | 共用标题、页码、字体、颜色与字号 |
| [components](components/) | 每页一个可编辑的 Vue 组件，按本页的 `useSlideContext().$clicks` 更新，不依赖全局页码 |
| [data/loanRules.js](data/loanRules.js) | P14–P18 和 P21 共用的借阅问题、条款与原表行号 |
| [salon.css](salon.css) | P22–P40 共用的正文、对照表与实验原图样式 |
| [LabShot.vue](components/LabShot.vue) · [图像尺寸](data/labImages.js) | 按原始像素指定取景区域，等比例显示 [实验素材](public/practicum/) |
| [public/dify.svg](public/dify.svg) | 与原版一致的官方字标，封面使用原比例 |
| [play.mjs](play.mjs) | 本机静态服务，提供投影和讲者路由 |

全包 40 页，84 次页内揭示，含首屏共 124 个画面。调节步数时同步修改该页 frontmatter、组件条件和备注里的 `[click]`。SVG 内的字号使用带 px 的 CSS 属性，避免 UnoCSS 将无单位的字号属性解释为工具类。

## 材料说明

本课是独立的教学示例，未获得或声称 Dify 官方认证或背书。Dify 及其标识归 LangGenius, Inc. 所有。参见[官方字标原件](https://github.com/langgenius/dify/blob/a281f3aef71b5b93e048b142183a73f128054d63/web/public/logo/logo.svg)、[品牌指南](https://www.dify.ai/zh/brand-guidelines)与[使用条款](https://www.dify.ai/zh/legal/brand-usage-terms)。P02 依据仓库的[会议输入](../slidev/captures/p07-meeting-notes.jpg)和[实际输出](../slidev/captures/p07-run-result.jpg)重新排版，P06 内嵌的[实机列表](public/evidence/models.jpg)与[原始配置截图](../slidev/captures/06.jpg)字节一致。P07 的错误期限是教学假设。P09 的[提示截图](public/evidence/meeting-prompt.jpg)与 P12 的[工作流](public/evidence/meeting-workflow.png)沿用仓库实机原图，组件控制取景。P08 的概率分布、P11 的向量和排序、P12 的排查题均为示意。

P14–P18 的依据是[借阅指南原表](../slidev/public/library/guide-original.md)和[清洗稿](../slidev/public/library/guide-clean.md)。P16 的坐标、P17 的分路集合、P18 的分数与阈值均为教学设定。投影在正文中交代必要的示例条件。P19–P20 是日历工具设计，P21 的错答用于分析。可对照 [P20 讲者窗口](../../docs/slidev-v2-p01-p21/p20-presenter.jpg)与[同一步投影](../../docs/slidev-v2-p01-p21/p20-2.jpg)。

P25–P35 以仓库已有实机画面与[脱敏记录](../../docs/runs/2026-12-15-p29-p34/README.md)为依据。P35 的发布和同工作区导入来自历史应用。当前三份草稿只做过工作室预览。P38 为设计场景。播放无需 Dify，亲自搭建仍需单独准备工作区和获准资源。

## 4.7 历史候选版（725541d）

[4.7 候选播放包](../Dify技术沙龙-P01-P40-4.7全稿精修候选播放包.zip)和以下两份 PPTX 对应[原验收报告](../../docs/slidev-v2-4.7-playback/README.md)。此前的[排版图册](../../docs/slidev-v2-4.7-layout/README.md)与[播放实施方案](../../docs/沙龙第四阶段4.7全稿排版评审与动画播放实施方案.md)保留供历史核对。

基于同一构建源码 `725541d`、以 `1920×1080` 无损 PNG 与锁定 `pptxgenjs 4.0.1` 封装两份标准 16:9 OOXML `.pptx`（非原生可编辑对象或 Vue 动画，不替代上方 Slidev 交互离线主版本）：

- **[PowerPoint 分步演示版（124 页）](../Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx)**：`37.601 MB`，SHA-256 `ea2ca91ce8101363917563f4ca48ddf8c5e6e4f489b327e63ac8e7a3fc3c12b6`；按 P01–P40 各页 `step0` 至末态顺序排列，每页写入按 `[click]` 分段的讲者备注（零删失），P40 叠加 18 条原生超链接热区。
- **[PowerPoint 完整画面版（40 页）](../Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx)**：`13.125 MB`，SHA-256 `293cbe829bf21d1ae5c4c285b30bba62f6309864451ef9627fb6158dba4363c0`；每逻辑页取最终态，保留完整讲者备注，P40 叠加 18 条原生超链接热区。

两份文件已通过 OOXML 包结构/备注无损审计及本机 Microsoft PowerPoint 16.0（Build 20326）打开、备注读取、18 条超链接识别、画面导出与单屏窗口放映测试；P40 三份 L1 语料随离线 ZIP（`dist/practicum/`）及仓库目录独立提供，不伪造相对下载链接。目标教室电脑物理双屏演讲者视图、断网 PowerPoint 实机放映及 WPS 兼容性保留在第五阶段待验，详见 [A01–A07 验收报告](../../docs/slidev-v2-4.7-playback/README.md)。

更早的课件可下载[P01–P40 知识内容修订版播放包](../Dify技术沙龙-P01-P40知识内容修订版播放包.zip)（`25cb91b`）与 [P01–P40 初稿播放包](../Dify技术沙龙-P01-P40初稿播放包.zip)（`3e9efe4`）。
