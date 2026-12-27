# 安装、升级与回退

## 从网址安装（推荐）

1. 打开 Settings → Plugins → Manage Plugins → Global Plugins。如果入口不可用，请联系工作区管理员。
2. 选择 Add plugin → Install from URL，粘贴 `https://github.com/tangmingyincheng/thymer-zh-cn`。也可以使用[清单直链](https://raw.githubusercontent.com/tangmingyincheng/thymer-zh-cn/main/thymer-plugin.json)。
3. 点击 Load Plugin。核对名称、作者、版本和来源后确认安装并启用。插件代码可以访问界面，请只安装可信来源的代码。
4. 返回侧栏检查“搜索”“快速跳转”“任务”。待 Thymer 同步完成后刷新，再检查设置、命令菜单是否正常。

## 离线手动安装

下载 [Release](https://github.com/tangmingyincheng/thymer-zh-cn/releases/latest) 中的 `Thymer-zh-CN-1.1.0.zip`，解压后点击 Add plugin → Create a plugin。将 `plugin.json` 的全部内容贴入 Configuration，将 `plugin.js` 的全部内容贴入 Custom Code；Custom CSS 留空。点击 Preview 检查，再点保存。不要粘贴到笔记正文，不要把 ZIP 地址填进安装框。

## 更新与卸载

- 网址安装：Plugins → Check for updates，核对版本后手动确认。若用固定版本链接安装，将继续指向该版本。
- 手动安装：先备份，再在旧插件中更新代码；或停用旧插件后改用网址安装。不要同时开启两份。
- 恢复英文：在“设置 → 插件 → 管理插件 → 全局插件”关闭本插件，必要时刷新。共享工作区的更改会影响其他成员。
- 如字体不同，先检查设备是否已安装对应字体。语言包不提供字体下载。出现误翻请先停用并反馈，不要在工作区中批量替换笔记文字。
