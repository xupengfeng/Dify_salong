# Dify 与大模型应用开发 · 第一章 Slidev 试制版

7 页，计划讲授 15 分钟。画布 1280 × 720。本目录独立于原有的 [35 页版本](../slidev/README.md)。本章只含 P01–P07，最后一页的备注衔接后续模型原理。

## 播放

下载 [第一章播放包](../Dify技术沙龙-第一章Slidev试制版.zip) 并完整解压。在安装 Node.js 22.12 或兼容版本的 Windows 电脑上双击 `播放.cmd`，或在解压目录运行 `node play.mjs`。播放预构建版本无需安装 npm 依赖，也无需启动 Dify。请通过本机服务读取页面，直接双击 `dist/index.html` 无法加载正确路径。

- 播放器只监听本机。默认使用 `http://127.0.0.1:4174/1`，若端口占用则自动另选，以终端显示的地址为准。按右键推进一步，左键回退，F11 可切换浏览器全屏。
- 讲者在同一浏览器打开终端显示的 `/presenter/1`，将投影页放到第二屏。控制台可看备注、当前页和下一步。讲者与听众共用同一构建文件，备注不含私密信息。
- 将终端保持开启，结束时按 Ctrl+C。命令行加 `--no-open` 可只启动服务。
- [逐页图像与试制记录](../../docs/沙龙第四阶段4.3第一章试制与播放审核.md)提供参考原页、状态和验收范围。浏览器投影图在仓库内，第三方参考原稿没有放进播放包。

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
| [public/dify.svg](public/dify.svg) | 与原版一致的官方字标，封面使用原比例 |
| [play.mjs](play.mjs) | 本机静态服务，提供投影和讲者路由 |

P01 无揭示，P03 一次，其余各两次，共 18 个画面。调节步数时同步修改该页 frontmatter、组件条件和备注里的 `[click]`。SVG 内的字号使用带 px 的 CSS 属性，避免 UnoCSS 将无单位的字号属性解释为工具类。

## 材料说明

本课是独立的教学示例，未获得或声称 Dify 官方认证或背书。Dify 及其标识归 LangGenius, Inc. 所有。参见[官方字标原件](https://github.com/langgenius/dify/blob/a281f3aef71b5b93e048b142183a73f128054d63/web/public/logo/logo.svg)、[品牌指南](https://www.dify.ai/zh/brand-guidelines)与[使用条款](https://www.dify.ai/zh/legal/brand-usage-terms)。P02 依据仓库的[会议输入](../slidev/captures/p07-meeting-notes.jpg)和[实际输出](../slidev/captures/p07-run-result.jpg)重新排版，P06 内嵌的[实机列表](public/evidence/models.jpg)与[原始配置截图](../slidev/captures/06.jpg)字节一致。P07 的错误期限是教学假设。
