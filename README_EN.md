# Thymer Chinese — Simplified Chinese language pack

[简体中文](README.md) · [Releases](https://github.com/tangmingyincheng/thymer-zh-cn/releases) · [Report an issue](https://github.com/tangmingyincheng/thymer-zh-cn/issues)

An unofficial global plugin for Thymer. It translates interface labels, commands, editor menus, collection controls and settings using 1,986 local entries and contextual rules. It does not use a translation API or write to note records.

![Localized theme preferences](assets/screenshots/settings.png)

## Install

Open **Settings → Plugins → Manage Plugins → Add plugin → Install from URL**. Paste:

```text
https://github.com/tangmingyincheng/thymer-zh-cn
```

Choose **Load Plugin**, review the author and source, then confirm installation. Check with the workspace administrator first: global plugins affect the workspace. Disable older manual copies before installing. Use **Check for updates** for URL installs; disable the plugin and refresh to revert.

For manual installation, unzip the release, create a global plugin and paste `plugin.json` into Configuration and `plugin.js` into Custom Code. Preview, save and enable. No separate CSS is required. Manual copies do not receive URL updates.

## Scope and privacy

The plugin observes rendered UI elements locally. It leaves ambiguous names and code alone where possible. It does not upload content, download fonts or change Thymer sync. Installed fonts are used in order: PingFang SC, Noto Sans SC / CJK SC, Source Han Sans, Microsoft YaHei, then the theme fallback. No fonts are distributed.

Tested in Ego Lite on Windows. Previewed, saved and read back via Thymer Desktop 1.0.20 MCP. Native windows, third-party plugins and uncommon dialogs may have untranslated strings. Command search and date input may still need English keywords. Please redact private content in issue reports.

## Contributing

Edit the files in `src/`, then run `node scripts/build.mjs`, `node scripts/build.mjs --check` and `node --check plugin.js` with Node.js 20 or newer. Commit the generated root plugin too. No dependencies are required.

[MIT](LICENSE) · tangmingyincheng. Not affiliated with Thymer. Third-party names, UI and fonts belong to their respective owners.
