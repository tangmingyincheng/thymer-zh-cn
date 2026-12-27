![Thymer 简体中文语言包](assets/banner.png)

# Thymer Chinese · 简体中文语言包

[English](README_EN.md) · [安装与更新](docs/installation.md) · [更新日志](CHANGELOG.md) · [反馈漏翻](https://github.com/tangmingyincheng/thymer-zh-cn/issues/new)

非官方 Thymer 全局插件。把侧栏、命令、编辑器菜单和设置中的英文显示为简体中文，不调用在线翻译服务，也不写入笔记数据。

**v1.1.0** 重点补齐设置页、桌面版 MCP 与镜像、页面属性、表格菜单和日期选择器。已通过网址安装的用户可在插件管理页点击“检查更新”。

## 安装

在 Thymer 中打开 **Settings → Plugins → Manage Plugins → Add plugin → Install from URL**，粘贴以下地址：

```text
https://github.com/tangmingyincheng/thymer-zh-cn
```

点击 **Load Plugin**，核对作者 `tangmingyincheng` 和插件名称，再确认安装。全局插件作用于工作区，共享工作区请先与管理员确认。若已手动安装测试版，请先备份并停用旧版，避免两份同时运行。

[下载离线包](https://github.com/tangmingyincheng/thymer-zh-cn/releases/latest) · [查看安装清单](thymer-plugin.json)

## 使用体验

| 位置 | 示例 |
| --- | --- |
| 快速跳转 | `Search for 'Project X' in all text` → 在全文中搜索“Project X” |
| 集合视图 | `Sort: Status` → 排序：Status，保留字段原名 |
| 编辑器 | 行格式、内容块、任务标记、链接与右键菜单 |
| 设置 | 快捷键帮助、日期、主题、AI 智能体、Markdown 镜像和导出 |

![中文主题设置与侧栏](assets/screenshots/settings.png)

## 字体、数据与兼容性

- 1,986 条去重词条，另有动态提示规则。界面字体按设备可用性依次尝试苹方、Noto Sans SC / CJK SC、思源黑体、微软雅黑及系统回退。不携带字体文件，不下载字体。西文与数字沿用主题。
- 插件在本地观察界面变化，匹配系统控件并替换显示文字。不会将内容发送给翻译服务，不改变 Thymer 自身的同步机制。停用即可恢复；如有残留请刷新。
- 基于 Thymer 的界面结构，在 Windows 的 Ego Lite 实测，通过 Thymer 桌面版 1.0.20 的 MCP 预览、保存和回读。未逐屏验证所有平台。系统原生窗口、部分错误弹窗、第三方插件和自定义名称可能保留英文。日期输入与命令检索仍遵循原应用规则。
- 遇到漏翻或误翻，请提交操作路径、原文、预期译文、系统和客户端版本。截图请遮盖账号、私人笔记、密钥及邀请链接。

## 参与维护

编辑 [词典](src/translations.json)、[界面逻辑](src/plugin.js) 或 [字体规则](src/typography.css)。在仓库根目录使用 Node.js 20+，无需安装依赖：

```sh
node scripts/build.mjs
node scripts/build.mjs --check
node --check plugin.js
```

根目录 `plugin.js` 是生成的独立安装文件，请连同源码一起提交。发布新版本时同步更新清单的版本号，保留插件 ID 和安装地址。参见 [Thymer 官方 SDK](https://github.com/thymerapp/thymer-plugin-sdk)。

[MIT](LICENSE) · 作者 [tangmingyincheng](https://github.com/tangmingyincheng)。本项目与 Thymer 官方无隶属关系，产品名称、界面及第三方字体的权利归各自权利人。
