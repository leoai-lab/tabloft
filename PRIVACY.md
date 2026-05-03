# Privacy / 隐私说明

## 中文

TabLoft 是一个本地优先的 Chrome 扩展。它的目标是整理你当前浏览器里的标签页，而不是收集数据。

### 读取什么

TabLoft 会通过 Chrome 的 `tabs` 权限读取当前打开标签页的基础信息：

- 标签页 URL
- 标签页标题
- 窗口 ID
- 当前是否激活
- 是否固定

这些信息用于按域名分组、聚合多开页面、检测重复标签、切换标签、关闭标签、固定标签，以及保存链接到「稍后处理」。

### 存储什么

TabLoft 使用 `chrome.storage.local` 在本机保存：

- 收藏夹入口
- 稍后处理链接
- 语言设置
- 昵称
- 在扩展内标记的固定状态

### 不做什么

当前版本不会：

- 创建账号
- 把标签数据发送到服务器
- 使用分析统计
- 加载远程脚本
- 加载 Google Fonts
- 调用第三方 favicon API
- 把你的浏览器会话同步到云端

### 权限说明

- `tabs`: 读取并管理标签页，用于分组、切换、固定、关闭和重复标签清理。
- `activeTab`: 与当前激活标签页上下文交互。
- `storage`: 保存本地设置、收藏夹和稍后处理链接。
- `favicon`: 使用 Chrome 内置 favicon 端点显示网站图标。

## English

TabLoft is a local-first Chrome extension. It is designed to organize your current browser session, not collect data.

### What It Reads

TabLoft reads basic open-tab metadata through Chrome's `tabs` permission:

- Tab URL
- Tab title
- Window ID
- Active state
- Pinned state

This data is used to group tabs by domain, show multiple pages from the same site together, detect duplicate tabs, switch tabs, close tabs, pin tabs, and save links for later.

### What It Stores

TabLoft stores the following data locally in `chrome.storage.local`:

- Favorite shortcuts
- Saved-for-later links
- Language preference
- Display name
- Pinned states tracked inside the dashboard

### What It Does Not Do

The current version does not:

- Create an account
- Send tab data to a server
- Use analytics
- Load remote scripts
- Load Google Fonts
- Call third-party favicon APIs
- Sync your browser session to the cloud

### Permissions

- `tabs`: read and manage browser tabs for grouping, focusing, pinning, closing, and duplicate cleanup.
- `activeTab`: interact with the currently active tab context.
- `storage`: save local preferences, favorites, and saved links.
- `favicon`: show website icons through Chrome's built-in favicon endpoint.
