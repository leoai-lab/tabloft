# TabLoft

[简体中文](#简体中文) | [English](#english)

> 一个苹果风格、隐私优先的 Chrome 新标签页工作台。  
> An Apple-inspired, privacy-first Chrome new tab workspace.

TabLoft helps heavy tab users turn a crowded browser session into a calm, local-only dashboard for open tabs, favorite shortcuts, duplicate cleanup, pinned tabs, and saved-for-later links.

![TabLoft preview](screenshots/tabloft-preview.png)

## 简体中文

TabLoft 是一个为重度标签页用户设计的新标签页扩展。它不做复杂的云同步，也不把你的浏览数据发到服务器，而是把当前浏览器里的标签、收藏入口、稍后处理和重复标签整理在一个更安静的界面里。

### 适合谁

- 经常同时打开很多标签页的人
- 需要快速看清「哪些网站开了很多页面」的人
- 想清理重复标签，但又不想误关重要标签的人
- 喜欢简洁、偏 macOS / Apple 风格界面的人

### 主要功能

- 当前标签按域名自动分组
- 一个页面的域名显示为紧凑单行，多个页面才展开成分组
- 两列智能排布，减少空洞和滚动距离
- 重复标签检测和一键清理
- 固定 / 取消固定标签
- 保存到「稍后处理」
- 收藏夹快捷入口
- 收藏夹支持拖动排序
- 中文 / English 语言设置
- 本地存储，无账号、无服务端、无分析追踪

### 本地安装

1. 下载或克隆这个仓库。
2. 打开 Chrome，进入 `chrome://extensions`。
3. 打开右上角「开发者模式」。
4. 点击「加载已解压的扩展程序」。
5. 选择仓库里的 `extension/` 文件夹。

### 隐私说明

TabLoft 只使用 Chrome 扩展 API 在本机读取和管理标签页。收藏入口、稍后处理、昵称、语言和固定状态都保存在 `chrome.storage.local`。

当前版本没有账号系统、没有服务器、没有分析统计、没有远程脚本，也不会调用第三方 favicon 服务。完整说明见 [PRIVACY.md](PRIVACY.md)。

### 致谢

TabLoft 基于 Zara Zhang 的开源项目 [Tab Out](https://github.com/zarazhangrui/tab-out) 二次开发。原项目采用 MIT License，TabLoft 保留原始许可声明，并在 [NOTICE.md](NOTICE.md) 中明确说明来源和致谢。

感谢 Zara 把 Tab Out 开源出来，让这个方向可以继续被探索。

[Back to top](#tabloft)

## English

TabLoft is a Chrome new tab extension for people who live in too many tabs. It gives you a calm dashboard for open tabs, favorite shortcuts, duplicate cleanup, pinned tabs, and saved-for-later links.

### Who It Is For

- People who keep many tabs open at once
- Makers, researchers, operators, and AI power users
- Anyone who wants to understand their browser session at a glance
- Users who prefer a clean, local-first Chrome extension

### Features

- Groups open tabs by domain
- Shows single-tab domains as compact rows
- Expands only domains with multiple open pages
- Two-column balanced layout for less scrolling
- Duplicate tab detection and cleanup
- Pin / unpin tab controls
- Save links for later
- Favorite shortcuts
- Drag-and-drop sorting for favorites
- Chinese and English UI
- Local-first storage with no analytics or backend

### Install Locally

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Enable Developer mode.
4. Click **Load unpacked**.
5. Select the `extension/` folder.

### Privacy

TabLoft uses Chrome extension APIs to read and manage tabs locally. Favorites, saved links, language, nickname, and pinned states are stored in `chrome.storage.local`.

The current version has no account system, no backend, no analytics, no remote scripts, and no third-party favicon API calls. Read more in [PRIVACY.md](PRIVACY.md).

### Attribution

TabLoft is a derivative work based on [Tab Out](https://github.com/zarazhangrui/tab-out) by Zara Zhang. The original project is licensed under MIT. This project preserves the original license notice and includes explicit attribution in [NOTICE.md](NOTICE.md).

Thank you to Zara for making Tab Out open source.

[Back to top](#tabloft)

## Roadmap

- Import / export settings
- Import favorites from a JSON backup
- Optional dark mode polish
- Better first-run onboarding
- Chrome Web Store package preparation

## License

MIT. See [LICENSE](LICENSE).
