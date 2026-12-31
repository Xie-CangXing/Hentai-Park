## 中文

### 新功能

- 最近的收藏和屏蔽操作可以逐项撤销。连续操作多部作品时，也可以一次撤销整组更改。
- Android 和 Linux 恢复备份前可先预览内容，确认哪些数据会合并、哪些设置和站点登录状态可能被替换。
- Android 支持从仓库批量安装站点。可以按分类和关键词筛选，安装前统一核对版本和访问范围。
- Web 服务端可同时开放 HTTPS 代理和可信局域网 HTTP 直连。两个入口共用书库，分别登录和退出。

### 改进

- 内容翻译会保留已完成的译文，重新打开时可以直接阅读。小说按阅读位置逐段翻译，网络中断时仍可阅读原文。无痕模式不会保存新译文。
- 以图搜图时可以拖动选区或输入四条边界的像素值，上传前能更精确地裁剪图片。
- 聚合搜索可以单独重试加载失败的站点。添加订阅时会根据站点和订阅类型提示应填写的内容。
- 调整了作品详情页的阅读、播放和目录入口，窄屏和大字号下更容易找到常用操作。
- Apple 设备开启隐私遮罩后，弹窗也会随主窗口隐藏内容。返回书库时更容易回到上次浏览的位置。
- 酒馆回复保存失败时可以重试或复制未保存的内容。生成会话摘要时可以选择纳入最近多少条消息。

### 修复

- 修复了在一个窗口确认删除历史记录时，另一个窗口刚更新的进度也可能被删除的问题。
- 修复了小说译文与原文字数不同时，切换显示语言后阅读位置可能偏移的问题。
- 修复了 Apple 设备在短视频列表加载下一页时点击下一条，加载完成后仍停留在原视频的问题。
- 修复了 Apple 设备完成站点验证后，应用仍可能提示验证未完成的问题。

### 插件更新

- MissAV 0.0.20 改用 missav.live 为主站，保留 missav.ai 作为备用站，兼容两个域名的作品链接。

## English

### New

- You can undo recent changes to favorites and blocked items individually or undo a group of changes made in quick succession.
- On Android and Linux, preview a backup before restoring it to see which data will merge and which settings and site sign-ins may be replaced.
- Android can install multiple sites from a repository at once. Filter by category or keyword and review versions and permissions before installing.
- A Web server can now accept both HTTPS proxy connections and direct HTTP connections on a trusted local network. The two addresses share a library but have separate sign-ins.

### Improvements

- Completed translations are saved for the next time you open a work. Novels are translated paragraph by paragraph as you read, and the original text remains available if you lose your connection. Private browsing saves no new translations.
- For reverse image searches, drag the selection or enter pixel coordinates for all four edges to fine-tune the crop before uploading.
- You can retry just the sites that failed in a multi-site search. Subscription forms now show what to enter for the selected site and subscription type.
- Read, play and chapter list controls are easier to find on work pages, especially on narrow screens and with large text.
- On Apple devices, the privacy screen now covers dialogs along with the main window. Returning to the library also takes you back to where you were browsing.
- If a Tavern reply fails to save, you can retry or copy the unsaved text. You can also choose how many recent messages to include in a conversation summary.

### Fixes

- Fixed an issue where confirming history removal in one window could delete progress just updated in another window.
- Fixed reading position shifts when switching between a novel and a translation of a different length.
- Fixed an issue on Apple devices where tapping Next while more short videos were loading could leave you on the same video.
- Fixed an issue on Apple devices where the app could still report a pending site verification after you completed it.

### Plugin updates

- MissAV 0.0.20 now uses missav.live as the main site and keeps missav.ai as a fallback. Links from both domains are supported.
