# Aurora Theme / 极光主题

A switchable violet-and-indigo theme plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), with a left sidebar entry, an independent main panel, accent colors, softer corners and a localized UI.

一个可切换的 DeepSeek Harness 主题插件：左侧栏入口 + 独立主面板 + 强调色 + 更柔和的圆角，中英文界面。

![Preview](docs/preview.svg)

## Features / 功能

- 左侧栏「Aurora Theme / 极光主题」入口，点击打开独立主面板。
- 面板内切换：跟随系统 / 极光浅色 / 极光深色 / 原版。
- 三种强调色：靛蓝、玫瑰、青绿；影响按钮、焦点环与选中边框。
- 设置 → 常规中新增一行，可直接切换极光浅色/深色或打开面板。
- 全局配色 token、圆角、品牌标记与名称随主题更新；明暗两套配色。
- 面板内提供可交互的样式预览。

## Requirements / 环境

- DeepSeek Harness `0.2.2-rc.5`（桌面版 / Web 客户端）。
- 主题 API 与 slot 契约随 DSH 版本变化；升级 DSH 后请重新验证入口与面板。

## Install / 安装

1. 克隆或下载本仓库到本地。
2. 在 DSH 的 **Plugins → Add plugin** 中选择该目录安装。
3. 刷新页面；若入口未出现，重启 DSH 一次（Client 模块可能缓存旧版本）。

切换入口位于左侧栏；也可以在 **Settings → General** 找到「Aurora Theme / 极光主题」行。

## How it works / 实现说明

插件是一个 Cordis bundle，Client 半边通过 `window.__ModuleLoader__` 注册：

- `sidebar.panellist` —— 左侧栏入口（list slot，`id / order / label`）。
- `main` —— 与入口同 id 的 keyed slot，承载主面板。
- `settings.general.item` —— 设置页中的主题切换行。
- `sidebar.brand.mark` / `sidebar.brand.name` —— 自定义品牌。
- `ctx.theme.overrideTokens()` —— 叠加极光 token（每项均含 `light` / `dark` 两值），强调色作为第二层覆盖。
- `ctx.locale.register()` —— 中英文文案。

插件不导入任何 `@deepseek-ai/dsh-client-*` 包作为模块，所有控件使用主题 token 自行绘制。

## Limitations / 已知限制

- DSH `0.2.2-rc.5` 的内置「外观」只持久化 `light` / `dark` / `system`，第三方主题 id 不会写回设置。因此本插件用 token 覆盖层实现配色，偏好保存在当前浏览器（`localStorage`），而不是注册一个重启后丢失的自定义主题 id。
- 设置行位于「常规」页外观行附近，而不是替换内置外观按钮。
- 「原版」只恢复 DSH 原配色；侧栏入口和品牌标记需要停用插件才会消失。
- 字体不会覆盖 DSH 设置里的字体偏好；仅面板与品牌使用插件自身的字体变量。
- 主题 token 值依据当前 DSH 版本；DSH 升级后可能需要调整。

## Files / 目录

```text
package.json          bundle manifest and Client entry declaration
cordis.patch.yml      plugin row inserted into the profile
index.js              Host half (empty; Client owns rendering)
client.js             Client half: slots, theme layers, panel UI
locale/en.json        English display metadata
locale/zh.json        Chinese display metadata
icon.svg              plugin icon
docs/DETAIL.md        detail page (English)
docs/DETAIL.zh.md     detail page (Chinese)
docs/preview.svg      feature illustration
```

## Development / 开发

- `node --check client.js` 检查语法。
- 修改 Client 代码后需要刷新页面；若无 `pnpm run dev:web` 监听，需要重启 DSH 才能加载新模块。
- 主题颜色集中在 `client.js` 的 `AURORA_TOKENS` 与 `ACCENTS`；两项都必须为 `{ tokenName: { light, dark } }` 结构。

## License / 许可证

[MIT](LICENSE) © 2026 nieee
