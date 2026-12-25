# Obsidian 轻发助手

> 写完即发：深度嵌入 Obsidian 的一站式创作与分发插件——**公众号排版预览 · 5 大平台零图床一键同步 · 内置图卡工坊**

- 官方网站：[www.zhishita.cn/qingfa](https://www.zhishita.cn/qingfa)
- 当前版本：`v4.3.8`
- 支持系统：Windows / macOS（Obsidian 桌面端 `1.4.0+`）

---

## 核心功能

### 1. 公众号排版预览
- 内置 10 套视觉主题（Claude 暖纸、清爽阅读、播客笔记、微信原生、媒体橙、商务蓝、清新绿、极简暗黑、紫罗兰等）、12 种字体、5 种 H2 标题装饰、11~32px 自定义字号；
- 真实手机框实时预览，一键带内联 CSS 样式复制直粘公众号后台。

### 2. 5 大图文平台一键同步
- 支持 **微信公众号、知乎、百家号、搜狐号、今日头条**；
- **零图床本地直传**：无需折腾 OSS 或第三方图床，本地配图直接粘贴进编辑器，自动清理多余空行并支持设置单图封面；
- 支持 **存草稿（手动复核）** 与 **全自动单图封面发布**，同步完成自动回写 Frontmatter 发布台账；
- 个人创作者可配合本仓库附带的极简 **Chrome / Edge 透传扩展**（`browser-extension/`）直连本机浏览器；机构矩阵团队支持按目录绑定指纹浏览器窗口与防串号拦截。

### 3. 内置图卡工坊
- Obsidian 笔记实时联动生成小红书 / 公众号 / 朋友圈图卡，支持多图分页与 9:16、3:4、1:1 等比例；
- 支持 **局部文字任意改色**（包括 H1/H2/H3 标题、列表与多行选区），一键导出 1×/2× 高清 PNG / JPG / WebP。

---

## 安装方式

### 方式一：通过 GitHub Releases 手动安装（推荐）
1. 前往本仓库右侧 **[Releases](https://github.com/jiachunzhu/obsidian-qingfa-public/releases)** 下载最新版本的 `main.js`、`manifest.json`、`styles.css`、`THIRD-PARTY-LICENSES.txt`；
2. 在你的 Obsidian 知识库中新建目录：`.obsidian/plugins/obsidian-qingfa/`；
3. 将上述 4 个文件放入该目录；
4. 重启 Obsidian，在 **设置 → 第三方插件** 中启用 **Obsidian 轻发助手**。

### 方式二：通过 BRAT 插件一键安装与更新
1. 在 Obsidian 社区插件市场安装并启用 **BRAT**；
2. 打开 BRAT 设置 → **Add Beta plugin** → 输入本仓库地址：`jiachunzhu/obsidian-qingfa-public`；
3. 点击添加并启用即可，后续可一键检查更新。

### 配套 Chrome / Edge 透传扩展（可选）
本仓库 `browser-extension/` 目录为开源透传扩展（仅监听本机 `127.0.0.1:19876` 做 CDP 桥接，不含平台业务代码）：
1. 下载本仓库中的 `browser-extension/` 文件夹；
2. 打开 Chrome 或 Edge 的扩展管理页（`chrome://extensions` / `edge://extensions`），开启「开发者模式」；
3. 点击「加载已解压的扩展程序」，选择 `browser-extension` 文件夹即可。

---

## 版本说明

- **免费体验版（永久免费）**：本机 Chrome / Edge 浏览器，每次任选 3 平台同步，完整体验排版预览与图卡工坊；
- **陪跑版（单机全平台）**：绑定 1 台电脑，解锁全平台不限数量同步与云端规则热更新；
- **机构矩阵版**：解锁全平台 + 指纹浏览器多账号矩阵绑定与防串号风控拦截。

更多详情与授权获取请访问官网：[www.zhishita.cn/qingfa](https://www.zhishita.cn/qingfa)

---

## 开源致谢

本插件内置图卡排版与渲染引擎基于开源项目 [Joka](https://github.com/joeseesun/joka)（Copyright © 2026 向阳乔木 (Joe)，MIT License）深度适配与二次开发，完整许可声明见 [THIRD-PARTY-LICENSES.txt](./THIRD-PARTY-LICENSES.txt)。
