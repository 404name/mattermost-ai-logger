```
# Mattermost 聊天记录克隆客户端方案（V1）

## 1. 项目目标

做一个 Windows 桌面客户端，自动同步远程 Mattermost 聊天到本地，界面风格尽量贴近 Mattermost。

核心能力：

* 登录 Mattermost
* 拉取频道 / 私聊列表
* 拉取聊天记录并本地保存
* 支持差量同步 / 最近半年 / 最近一年 / 全量同步
* 本地按 Markdown 形式渲染聊天记录
* 提供顶部搜索
* 右侧嵌入本机 Claude 终端作为 AI 工作区
* 支持基于指定时间段 / 指定频道的聊天分析结果沉淀（QA / 经验项 / tag）

## 2. 技术栈（确认版建议）

### 客户端

* Electron
* React + TypeScript
* Tailwind CSS + shadcn/ui
* Zustand
* react-markdown + remark-gfm
* react-virtuoso
* xterm.js（右侧终端）
* node-pty（启动本地 Claude CLI）
* electron-builder

### 本地数据

* 第一阶段：全部 mock
* 第二阶段：SQLite

### 后端/同步层

* 第一阶段：不做真实后端
* 第二阶段：Electron main + 本地服务层封装 Mattermost API

## 3. 第一阶段（先做）

目标：快速做一版可点击原型，后端和数据全部 mock。

包含：

* 登录/初始化页

  * Mattermost URL
  * Token
  * 同步范围选择
  * Claude CLI 检测状态占位
* 主界面三栏 + 顶部搜索

  * 左：频道 / 私聊，默认最近 5 条，支持分页加载更多
  * 中：聊天记录流，Markdown 渲染，向上翻页加载本地 mock 历史
  * 右：终端面板，默认启动 Claude 的交互区域（第一阶段仅 mock 外观）
* 结论沉淀区

  * QA 列表
  * 经验项列表
  * tag 展示与筛选

## 4. 第二阶段（真实接入）

* 支持 PAT 登录（优先）
* 支持用户名/密码登录（后补）
* 调 Mattermost REST API 拉取：

  * 当前用户信息
  * 频道列表
  * 私聊列表
  * 指定频道消息
  * 增量同步
* 本地 SQLite 存储：

  * users
  * channels
  * direct_channels
  * posts
  * sync_jobs
  * insights
  * insight_tags
* 右侧终端真实启动 Claude CLI
* 支持将当前频道 / 时间段聊天记录一键送入 Claude
* 支持把 Claude 输出保存为 QA / 经验项 / 总结

## 5. 建议的最简登录方式

第一优先：

* Mattermost URL
* Personal Access Token

原因：

* 实现最简单
* 最适合你的本地服务联调
* 不需要优先处理复杂 session 流程

## 6. UI 布局

### 左侧

* Tab：频道 / 私聊
* 默认各展示最近 5 条
* 支持分页 / 加载更多
* 显示最后消息时间、未同步状态

### 中间

* 顶部显示当前会话名称
* 聊天记录按时间流展示
* Markdown 渲染
* 向上滚动触发加载更早本地消息

### 顶部搜索

* 支持“当前频道内搜索”
* 支持“全部聊天搜索”
* 支持按时间范围过滤

### 右侧

* 默认是 Claude 终端区
* 下方或抽屉区展示已沉淀的 QA / 经验项 / tag

## 7. 当前建议的开发顺序

1. 先完成前端 mock 原型
2. 你确认 UI 和交互
3. 再接 Mattermost API
4. 再接本地 Claude 终端
5. 最后补同步策略和结论沉淀

## 8. 当前待你最终拍板的项

* 是否第一阶段直接做“右侧终端外观 mock”，第二阶段再真实启动 Claude
* 是否登录先只保留 URL + Token
* 是否 Windows 优先，其它平台后补

```

可以，我已经按你的需求把方向收敛了，核心不偏了：

**目标就是做一个 Windows 桌面版的 Mattermost 聊天记录克隆客户端**，重点是：

* **自动同步远程 Mattermost 聊天到本地**
* **界面尽量贴近 Mattermost**
* **左侧频道/私聊列表**
* **中间聊天记录 markdown 渲染**
* **顶部搜索**
* **右侧 AI/Claude 工作区**
* **先做纯前端 mock，再接后端真实同步**

我也已经把方案文档先整理到旁边画布里了，方便你后面继续改。

### 我给你的确认结论

#### 技术栈

第一阶段我建议直接定成这套：

* **桌面壳**：Electron
* **前端**：React + TypeScript
* **样式**：Tailwind CSS + shadcn/ui
* **状态管理**：Zustand
* **聊天 markdown 渲染**：react-markdown + remark-gfm
* **长列表/消息流**：react-virtuoso
* **右侧终端**：xterm.js
* **本地启动 Claude CLI**：node-pty
* **打包**：electron-builder

这套选型的原因很直接：**Mattermost 官方桌面端本身就是 Electron**，官方 Web App 是 React/Redux 路线，官方也提供了 REST API 和 JS/TS client，因此你做“Windows 客户端 + Mattermost 接口接入”时，TypeScript/Electron 是最顺的一条路。([GitHub][1])

---

## 我对你需求的实现理解

### 1. 启步逻辑

你要求先确认能否实现：

* 登录
* 拉聊天列表
* 拉聊天记录

这个可以。Mattermost 官方公开提供 Web Services REST API，用于客户端和第三方应用接入。认证上，既可以走 **Personal Access Token**，也可以走登录接口获取 session token；官方 FAQ 也明确写了登录拿 token 的方式。([developers.mattermost.com][2])

所以我建议真实接入阶段优先顺序是：

**第一优先：`Mattermost URL + Personal Access Token`**
原因：

* 最精简
* 最适合你本地服务联调
* 先不碰复杂登录态

后续再补：

* 用户名/密码登录

---

### 2. 界面逻辑

我会按你这个结构来做，不改主思路：

#### 左侧

* 分成 **频道 / 私聊**
* 默认各展示最近 **5 条**
* 支持分页 / 加载更多
* 后续真实接入时，列表会来自 Mattermost 的频道和私聊接口

#### 中间

* 按聊天软件样式展示消息流
* **markdown 渲染**
* 向上翻页时优先加载**本地已同步记录**
* 视觉尽量贴近 Mattermost

#### 顶部

* 搜索框
* 支持：

  * 指定频道搜索
  * 全部搜索
  * 时间范围过滤

#### 右侧

这里按你后面的新要求收敛成：

* **右侧是终端工作区**
* 第一版先做终端外观 mock
* 第二版接本机 Claude CLI
* 默认执行 `claude`

也就是说，右侧不走复杂 RAG，不走知识库平台，而是更像：
**“聊天记录浏览器 + Claude 工作台”**

---

## 同步策略

你强调的是：

> 自动同步远程聊天到本地

这个我会按下面设计：

### 同步模式

用户可选：

* 差量同步
* 最近半年
* 最近一年
* 全量同步

### 本地落盘

第二阶段会做：

* 聊天消息入本地数据库
* 中间界面按本地消息渲染
* 支持“向上滚动加载更早记录”

### 本地存储

我建议第二阶段直接用：

* **SQLite**

原因：

* 桌面端最稳
* 查询、分页、搜索都方便
* 后面你要存 QA / 经验项 / tag 也合适

---

## 第一阶段交付边界

这块我建议就按你说的，不超范围：

### 第一阶段只做前端 mock

包含：

* 登录/初始化页
* 主界面三栏
* 顶部搜索
* 左侧频道/私聊分页
* 中间消息流 + markdown
* 右侧 Claude 终端区外观
* 结论沉淀区（QA / 经验项 / tag）先用 mock

**不做真实后端**
**不做真实 Mattermost 拉取**
**不做真实 Claude 终端联动**

你确认这版界面和交互之后，我再接第二阶段。

---

## 第二阶段再做的内容

* Mattermost URL + Token 校验
* 获取当前用户信息
* 拉取频道列表 / 私聊列表 / 消息
* 自动同步到本地 SQLite
* 差量同步策略
* 搜索落本地
* 右侧终端真实启动 `claude`
* 一键把当前频道/时间段聊天记录喂给 Claude
* 保存 Claude 输出为 QA / 经验项 / tag

---

## 你这个项目里，Mattermost 官方生态能给我们的依据

我已经确认到这几个关键点：

* Mattermost 官方提供 **REST API 文档**，用于客户端和第三方接入。([developers.mattermost.com][2])
* 官方桌面端是 **Electron**。([GitHub][1])
* 官方 Web App 是 **React + Redux**。([developers.mattermost.com][3])
* 官方有 **JavaScript/TypeScript client 包 `@mattermost/client`**。([npm][4])
* PAT 调用 REST API 的方式官方有说明。([developers.mattermost.com][5])
* 登录获取 session token 的方式官方 FAQ 也有说明。([developers.mattermost.com][6])

所以这条技术路线不是拍脑袋，是和官方生态一致的。

---

## 我现在建议你拍板的版本

我建议直接按这个版本开工：

### 最终确认版

* **桌面端**：Electron + React + TypeScript
* **第一阶段**：纯前端 mock
* **登录方式**：先做 URL + Token 外观
* **右侧 AI**：先做 Claude 终端面板 mock
* **第二阶段本地存储**：SQLite
* **第二阶段同步**：Mattermost REST API
* **目标平台**：Windows 优先

---

## 现在最适合的下一步

我已经把方案文档放到旁边画布里了。
你这边只要确认一句：

**“按这个方案开始，先做第一阶段前端 mock”**

我下一步就直接进入：
**前端原型结构设计 + 页面布局 + mock 数据定义**。

[1]: https://github.com/mattermost/desktop?utm_source=chatgpt.com "Mattermost Desktop application for Windows, Mac and Linux"
[2]: https://developers.mattermost.com/api-documentation/?utm_source=chatgpt.com "API Documentation"
[3]: https://developers.mattermost.com/contribute/more-info/webapp/?utm_source=chatgpt.com "Web app"
[4]: https://www.npmjs.com/package/%40mattermost/client?activeTab=readme&utm_source=chatgpt.com "mattermost/client"
[5]: https://developers.mattermost.com/integrate/reference/bot-accounts/?utm_source=chatgpt.com "Bot accounts"
[6]: https://developers.mattermost.com/integrate/faq/?utm_source=chatgpt.com "Frequently asked questions (FAQ)"
