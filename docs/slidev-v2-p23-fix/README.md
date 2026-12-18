# P23（P0）布局缺陷实证与修复验收记录

**基线版本**：[cd6facf](https://github.com/xupengfeng/Dify_salong/commit/cd6facfb08719b08021f7b53e3b0f9cf9ee73d6d)（完整初稿 [3e9efe4](https://github.com/xupengfeng/Dify_salong/commit/3e9efe47191975802884dcf8e68daafb7fd1619f)）  
**修改文件**：[AcceptanceCases.vue](../../materials/slidev-v2/components/AcceptanceCases.vue)  
**对应任务**：[4.7 全稿评审与集中精修实施规划](../沙龙第四阶段4.7全稿评审与集中精修实施规划.md)「P0：P23 已确认的布局缺陷」

## 一、浏览器计算样式与根因实证

在修复前的生产构建产物上，使用本机 Chrome（Headless CDP）访问 `http://127.0.0.1:4174/23` 并读取 `.salon .fixed` 的 `getComputedStyle` 与 `CSS.getMatchedStylesForNode`，**直接确证**冲突原因并非猜测，而是 UnoCSS 全局定位工具类碰撞：

| 核查项 | 修复前（`.fixed`） | 修复后（`.case-conditions`） |
| --- | --- | --- |
| 命中关键 CSS 规则 | `.fixed, [fixed=""] { position: fixed }` 与 `.fixed[data-v-9c193ba9] { display: flex; ... }` | 仅命中组件作用域规则 `.case-conditions[data-v-80a1c90a] { display: flex; gap: 38px; align-items: baseline; margin: 46px 0 37px }` |
| `computed.position` | `fixed`（脱离常规文档流） | `static`（回到常规文档流） |
| 条件条边界（1280×720） | `top: 244.59px ~ bottom: 281.59px` | `top: 244.59px ~ bottom: 281.59px` |
| 表格边界（1280×720，首态） | `top: 198.59px ~ bottom: 333.17px`（表头底线 `254.67px` 横穿条件条） | `top: 318.59px ~ bottom: 453.17px` |
| 条件条至表格间距（1280×720） | `-83.00px`（发生严重重叠） | `+37.00px`（无重叠） |
| 条件条至表格间距（960×540） | `-62.25px`（发生严重重叠） | `+27.75px`（无重叠） |

同时对 `materials/slidev-v2/components/` 全部 40 个 Vue 组件模板类名与编译 CSS 进行了全量交集排查，**确认全工程仅 `AcceptanceCases.vue` 的 `.fixed` 存在此类 UnoCSS 同名冲突**。

## 二、最小必要修复

在 [AcceptanceCases.vue](../../materials/slidev-v2/components/AcceptanceCases.vue) 中将条件说明容器类名 `.fixed` 替换为专用类名 `.case-conditions`（同步更新 `<template>` 与 `<style scoped>`），不改动文案、表格结构、间距数值及其他页面组件；随后在 `materials/slidev-v2` 中重新执行 `npm run build`（Node.js 22.12.0 / Slidev 52.14.2，构建通过）。

## 三、双分辨率三态与回退验收

在 `1280×720` 与 `960×540` 两个视口下，通过真实键盘事件依次推进 `ArrowRight`（状态 0 → 1 → 2）并执行 `ArrowLeft` 回退（状态 2 → 1 → 0），逐项核对文字、行间距、表头分隔线、底部结论与表格间距：

| 分辨率 | 阶段 | 条件条 `position` | 表格行数 | 导语→条件条间距 | 条件条→表格间距 | 表格→底栏结论间距 | 重叠检测 |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 1280×720 | 前进状态 0（缺预约） | `static` | 1 | `46.00px` | `37.00px` | `193.33px` | 无重叠 |
| 1280×720 | 前进状态 1（无人预约） | `static` | 2 | `46.00px` | `37.00px` | `115.33px` | 无重叠 |
| 1280×720 | 前进状态 2（已被预约） | `static` | 3 | `46.00px` | `37.00px` | `37.33px` | 无重叠 |
| 1280×720 | 回退状态 1 / 0 | `static` | 2 → 1 | `46.00px` | `37.00px` | 正常恢复 | 无重叠 |
| 960×540 | 前进状态 0（缺预约） | `static` | 1 | `34.50px` | `27.75px` | `145.00px` | 无重叠 |
| 960×540 | 前进状态 1（无人预约） | `static` | 2 | `34.50px` | `27.75px` | `86.50px` | 无重叠 |
| 960×540 | 前进状态 2（已被预约） | `static` | 3 | `34.50px` | `27.75px` | `28.00px` | 无重叠 |
| 960×540 | 回退状态 1 / 0 | `static` | 2 → 1 | `34.50px` | `27.75px` | 正常恢复 | 无重叠 |

相邻页 [P22](after/p22-0-1280x720.jpg) 与 [P24](after/p24-0-1280x720.jpg) 已同步目视核查，渲染与排版未受任何影响。原始 40 页初稿图册 [docs/slidev-v2-p01-p40](../slidev-v2-p01-p40/README.md) 保持原样以供历史回溯。

## 四、修复前后对照图

| 状态 | 修复前（`3e9efe4` 基线） | 修复后（1280×720） | 修复后（960×540） |
| --- | --- | --- | --- |
| 状态 0 · 读者未说明 | [![修复前 p23-0](before/p23-0.jpg)](before/p23-0.jpg) | [![修复后 p23-0 1280](after/p23-0-1280x720.jpg)](after/p23-0-1280x720.jpg) | [![修复后 p23-0 960](after/p23-0-960x540.jpg)](after/p23-0-960x540.jpg) |
| 状态 1 · 无人预约 | [![修复前 p23-1](before/p23-1.jpg)](before/p23-1.jpg) | [![修复后 p23-1 1280](after/p23-1-1280x720.jpg)](after/p23-1-1280x720.jpg) | [![修复后 p23-1 960](after/p23-1-960x540.jpg)](after/p23-1-960x540.jpg) |
| 状态 2 · 已被其他读者预约 | [![修复前 p23-2](before/p23-2.jpg)](before/p23-2.jpg) | [![修复后 p23-2 1280](after/p23-2-1280x720.jpg)](after/p23-2-1280x720.jpg) | [![修复后 p23-2 960](after/p23-2-960x540.jpg)](after/p23-2-960x540.jpg) |
