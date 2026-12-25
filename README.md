# Obsidian 轻发助手

> 写完即发：深度嵌入 Obsidian 的一站式创作与分发插件——**杂志级公众号排版预览 · 主流平台零图床一键同步 · 全功能图卡工作室**

- 官方网站：[www.zhishita.cn/qingfa](https://www.zhishita.cn/qingfa)
- 当前版本：`v4.6.6`
- 支持系统：Windows / macOS（Obsidian 桌面端 `1.4.0+`）

---

## 核心功能

### 1. 杂志级公众号排版预览
- 内置 **24 套分类主题**（经典阅读 / 高端杂志 / 主流媒体 / 清新治愈）、**14 款纯内联 CSS H2 标题**、**18 款书刊与系统字体**；
- 支持「紧凑 / 舒适 / 大气」三档呼吸感，字号、行距、字距均支持快捷档位与自定义数值；支持中英文自动加空格、Mac 代码框与左右实时同步滚动；
- 真实手机框实时预览，一键带内联 CSS 样式复制直粘公众号后台。

### 2. 主流图文平台一键同步（持续扩展）
- 目前已支持 **微信公众号、知乎、百家号、搜狐号、今日头条**，后续将持续扩展接入更多内容平台；
- **零图床本地直传**：无需折腾 OSS 或第三方图床，本地配图直接无损上传并插回原位，自动清理多余空行并设置单图封面；
- 支持 **存草稿（手动复核）** 与 **全自动单图封面发布**，同步完成自动回写 Frontmatter 发布台账；
- 配合本仓库提供的极简 **Edge / Chrome 浏览器扩展**（`obsidian-qingfa-extension.zip` / `browser-extension/`），仅通过本机 `127.0.0.1` 通信，直接复用你平时已登录的浏览器账号，绝不收集、不上传任何 Cookie、密码或笔记正文。

### 3. 内置全功能图卡工作室
- Obsidian 笔记实时联动生成小红书 / 抖音多页竖图与 **`2.35:1` 微信公众号头图**（`1800×766`）；
- 内置 **32 套精致版式模板**、**10 款封面配图构图**（顶/底图、顶/底渐融、全图暗罩/浅雾/色融/磨砂、电影字幕等），支持一键同步配图到全部页或一键全部取消；
- 支持 **局部文字任意改色**（顶部常驻色条）、原生 `↕ 空行` 留白与一键高清导出 PNG / JPG / WebP。

---

## 完整安装教程（共 2 步，均为必装）

> **重要提示**：本工具由 **① Obsidian 插件** + **② Edge / Chrome 浏览器扩展** 两部分组成，**两者均需安装**才能完成多平台一键同步。

### 第 1 步：安装 Obsidian 插件（必装）

#### 方式一：通过 GitHub Releases 手动安装（推荐）
1. 前往本仓库右侧 **[Releases 最新版本页面](https://github.com/jiachunzhu/obsidian-qingfa-public/releases/latest)**，下载以下 4 个插件文件：
   - `main.js`
   - `manifest.json`
   - `styles.css`
   - `THIRD-PARTY-LICENSES.txt`
2. 打开你的 Obsidian 知识库文件夹，进入 `.obsidian/plugins/`，新建文件夹 **`obsidian-qingfa`**；
3. 将上述 4 个文件放入 `.obsidian/plugins/obsidian-qingfa/`；
4. 重启 Obsidian，进入 **设置 → 第三方插件**，开启 **Obsidian 轻发助手**；
5. 点击 Obsidian 左侧功能区的纸飞机图标，即可打开右侧常驻工作台。

#### 方式二：通过 BRAT 插件自动安装与更新
1. 在 Obsidian 社区插件市场安装并启用 **BRAT**；
2. 打开 BRAT 设置 → **Add Beta plugin** → 输入：`jiachunzhu/obsidian-qingfa-public`；
3. 点击添加并启用即可（启用后仍需完成下方「第 2 步：安装浏览器扩展」）。

---

### 第 2 步：安装 Edge / Chrome 浏览器扩展（必装）

由于目前采用本地离线安装包分发，只需 1 分钟加载一次即可永久生效，无需反复操作：

1. **下载扩展压缩包**：前往 **[Releases 最新版本页面](https://github.com/jiachunzhu/obsidian-qingfa-public/releases/latest)**，下载附件 **`obsidian-qingfa-extension.zip`**；
2. **解压到固定目录**：将压缩包解压到一个**不会被误删的固定位置**（例如 `D:\obsidian-qingfa-extension\`），确认解压后的文件夹内包含 `manifest.json`、`background.js`、`popup.html` 等文件；
3. **打开浏览器扩展管理页**：
   - **Microsoft Edge**：在地址栏输入 `edge://extensions` 并回车；
   - **Google Chrome**：在地址栏输入 `chrome://extensions` 并回车；
4. **开启开发人员模式**：打开页面上的 **「开发人员模式」**（Chrome 为右上角「开发者模式」）开关；
5. **加载扩展文件夹**：点击 **「加载解压缩的扩展」**（Chrome 为「加载已解压的扩展程序」），选中刚才解压出来的 **`obsidian-qingfa-extension`** 文件夹；
6. **确认连接成功**：
   - 建议点击浏览器右上角扩展拼图图标，将 **Obsidian 轻发助手** 固定到工具栏；
   - 保持桌面端 Obsidian 处于打开状态，浏览器右上角扩展图标亮起绿色 **`ON`** 即表示已自动连上，随时可以一键同步！

> ⚠️ **注意事项**：
> - 解压后的 `obsidian-qingfa-extension` 文件夹**请勿删除或移动**，否则浏览器重启后扩展会失效；
> - 同步前请先在浏览器中登录好你要发布的自媒体平台账号；
> - 如需修改本机通信端口（默认 `19876`），点击浏览器右上角扩展图标即可调整并测试连接。

---

## 开源致谢

本插件内置图卡排版与渲染引擎基于开源项目 [Joka](https://github.com/joeseesun/joka)（Copyright © 2026 向阳乔木 (Joe)，MIT License）深度适配与二次开发，完整许可声明见 [THIRD-PARTY-LICENSES.txt](./THIRD-PARTY-LICENSES.txt)。
