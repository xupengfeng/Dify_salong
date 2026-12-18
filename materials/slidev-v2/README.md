# Dify 与大模型应用开发 · Slidev 新版 P01–P21

本包包含平台认知和 AI 应用核心技术原理两章，止于 P21 运行追踪与回答可靠性。画布 1280 × 720。保留原有的 [35 页版本](../slidev/README.md)，两套源稿相互独立。

## 播放

下载 [P01–P21 连续播放包](../Dify技术沙龙-P01-P21播放包.zip)并完整解压。在安装 Node.js 22.12 或兼容版本的 Windows 电脑上双击 `播放.cmd`，或在解压目录运行 `node play.mjs`。播放预构建版本无需安装 npm 依赖，也无需启动 Dify。请通过本机服务读取页面，直接双击 `dist/index.html` 无法加载正确路径。

- 播放器只监听本机。默认使用 `http://127.0.0.1:4174/1`，若端口占用则自动另选，以终端显示的地址为准。按右键推进一步，左键回退，F11 可切换浏览器全屏。
- 讲者在同一浏览器打开终端显示的 `/presenter/1`，将投影页放到第二屏。控制台可看备注、当前页和下一步。讲者与听众共用同一构建文件，备注不含私密信息。
- 第二章从 `/8` 开始，RAG 从 `/14` 开始，工具调用从 `/19` 开始。讲者页使用相同页码，例如 `/presenter/19`。
- 将终端保持开启，结束时按 Ctrl+C。命令行加 `--no-open` 可只启动服务。

[逐页审阅图册](../../docs/slidev-v2-p01-p21/README.md) · [第二章衔接检查](../../docs/沙龙第四阶段4.4第二章视觉与知识衔接评审.md) · [第三批制作记录](../../docs/沙龙第四阶段4.4第三批P19-P21制作与播放审核.md)

| 内容 | 画面 | 预览 |
| --- | ---: | --- |
| P01–P07 平台认知 | 18 | [平台与选型](../../docs/slidev-v2-p01-p21/README.md#platform) |
| P08–P13 模型、上下文与编排 | 22 | [文本、变量与会话](../../docs/slidev-v2-p01-p21/README.md#model) |
| P14–P18 入库、分段、向量、召回与筛选 | 17 | [检索与证据](../../docs/slidev-v2-p01-p21/README.md#rag) |
| P19–P21 工具调用、动态决策与可靠性 | 14 | [调用与追踪](../../docs/slidev-v2-p01-p21/README.md#tools) |

[第一章独立包](../Dify技术沙龙-第一章Slidev试制版.zip)、[P01–P13](../Dify技术沙龙-P01-P13播放包.zip)和 [P01–P18](../Dify技术沙龙-P01-P18播放包.zip)保留各批通过评审时的内容。连续版已补充机制说明并精简投影问句。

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
| [public/dify.svg](public/dify.svg) | 与原版一致的官方字标，封面使用原比例 |
| [play.mjs](play.mjs) | 本机静态服务，提供投影和讲者路由 |

全包 21 页，50 次页内揭示，含首屏共 71 个画面。调节步数时同步修改该页 frontmatter、组件条件和备注里的 `[click]`。SVG 内的字号使用带 px 的 CSS 属性，避免 UnoCSS 将无单位的字号属性解释为工具类。

## 材料说明

本课是独立的教学示例，未获得或声称 Dify 官方认证或背书。Dify 及其标识归 LangGenius, Inc. 所有。参见[官方字标原件](https://github.com/langgenius/dify/blob/a281f3aef71b5b93e048b142183a73f128054d63/web/public/logo/logo.svg)、[品牌指南](https://www.dify.ai/zh/brand-guidelines)与[使用条款](https://www.dify.ai/zh/legal/brand-usage-terms)。P02 依据仓库的[会议输入](../slidev/captures/p07-meeting-notes.jpg)和[实际输出](../slidev/captures/p07-run-result.jpg)重新排版，P06 内嵌的[实机列表](public/evidence/models.jpg)与[原始配置截图](../slidev/captures/06.jpg)字节一致。P07 的错误期限是教学假设。P09 的[提示截图](public/evidence/meeting-prompt.jpg)与 P12 的[工作流](public/evidence/meeting-workflow.png)沿用仓库实机原图，组件控制取景。P08 的概率分布、P11 的向量和排序、P12 的排查题均为示意。

P14–P18 的依据是[借阅指南原表](../slidev/public/library/guide-original.md)和[清洗稿](../slidev/public/library/guide-clean.md)。P16 的坐标、P17 的分路集合、P18 的分数与阈值均为教学设定。投影在正文中交代必要的示例条件。P19–P20 是日历工具设计，P21 的错答用于分析。可对照 [P20 讲者窗口](../../docs/slidev-v2-p01-p21/p20-presenter.jpg)与[同一步投影](../../docs/slidev-v2-p01-p21/p20-2.jpg)。
