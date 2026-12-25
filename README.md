# Obsidian 轻发助手 — 插件介绍与使用教程

> **写完即发**：深度嵌入 Obsidian 的一站式创作与分发插件——**杂志级公众号排版预览 · 主流平台零图床一键同步 · 全功能图卡工作室**

- **当前版本**：`v4.6.6`
- **适用系统**：Windows / macOS（Obsidian 桌面端 `1.4.0+`）
- **官方网站**：https://www.zhishita.cn/qingfa
- **插件下载（GitHub Releases）**：https://github.com/jiachunzhu/obsidian-qingfa-public/releases/latest
- **配套浏览器扩展（必装）**：https://github.com/jiachunzhu/obsidian-qingfa-extension （[图文教程](https://www.zhishita.cn/extension)）

---

## 一、核心功能与界面实拍

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1. 杂志级公众号排版预览</h3>
      <p align="center">
        <img src="./docs/images/01-preview.jpg" alt="公众号实时排版预览" width="100%" />
      </p>
      <ul>
        <li>内置 <strong>24 套分类主题</strong>（经典阅读 / 高端杂志 / 主流媒体 / 清新治愈）、<strong>14 款纯内联 CSS H2 标题</strong>、<strong>18 款书刊与系统字体</strong>；</li>
        <li>支持「紧凑 / 舒适 / 大气」三档呼吸感，字号、行距、字距均支持快捷档位与自定义数值；</li>
        <li>支持中英文自动加空格、Mac 代码框与左右实时同步滚动，点击右上角 <strong>「📋 复制排版」</strong> 直接带样式粘入公众号后台。</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>2. 主流平台一键同步（抖音、视频号开发中）</h3>
      <p align="center">
        <img src="./docs/images/02-sync.jpg" alt="主流平台一键同步" width="100%" />
      </p>
      <ul>
        <li>目前已支持 <strong>微信公众号、知乎、百家号、搜狐号、今日头条</strong> 等主流内容平台，<strong>抖音、视频号正在开发中</strong>，后续持续扩展接入；</li>
        <li><strong>零图床本地直传</strong>：无需折腾 OSS 或第三方图床，笔记配图支持 <code>+头图 / +光标 / +均布 / +尾图</code> 快捷插入，同步时自动无损上传并设置单图封面；</li>
        <li>支持 <strong>存草稿（手动复核）</strong> 与 <strong>自动发布</strong>，同步结果与时间自动回写笔记顶部 Frontmatter 台账，续发自动跳过已成功平台。</li>
      </ul>
    </td>
  </tr>
</table>

---

### 3. 内置全功能图卡工作室

- **多比例一键切换**：支持 `9:16` 抖音、`3:4` 小红书、`2.35:1` 公众号头图（`1800×766`）、`1:1`、`16:9` 及自适应长图；
- **33 款精选版式风格**：纯净画布、美术馆、大刊封面、单向历、包豪斯海报、酸性刊物、灵感小票、黑金典藏等；
- **高效内容编辑**：顶部常驻局部文字改色栏，快捷插入标题、加粗、高亮、待办清单、引用、双语原文、`↕ 空行`、流程图、表格、隐私打码与一键脱敏；
- **高级背景与材质**：支持设计 / 纯色 / 渐变 / 流光 / 丝绸背景配色、自定义起止色与角度，以及纯白 / 宣纸 / 毛玻璃 / 暗黑内卡材质。

<table>
  <tr>
    <td width="25%" align="center" valign="top"><img src="./docs/images/03-joka-ratios.jpg" alt="图卡多比例封面" width="100%" /></td>
    <td width="25%" align="center" valign="top"><img src="./docs/images/04-joka-templates.jpg" alt="33 款精选版式" width="100%" /></td>
    <td width="25%" align="center" valign="top"><img src="./docs/images/05-joka-editor.jpg" alt="内容编辑与局部改色" width="100%" /></td>
    <td width="25%" align="center" valign="top"><img src="./docs/images/06-joka-bg.jpg" alt="高级背景配色与材质" width="100%" /></td>
  </tr>
</table>

---

### 4. 本机浏览器零配置直连 & 多账号矩阵管理

- **个人单机零折腾**：配合配套的 Edge / Chrome 浏览器扩展，纯本机 `127.0.0.1` 通信，支持未打开浏览器时自动静音拉起；
- **多浏览器驱动兼容**：除本机常用 Chrome / Edge 外，同时支持 **比特浏览器 BitBrowser、AdsPower、Hubstudio、完全自定义 Local API 与直连 CDP**；
- **目录自动绑定与防串号**：按 Obsidian 文件夹自动绑定对应账号与窗口 ID，自动加入防串号词库保护，支持一键测试拉起窗口。

<table>
  <tr>
    <td width="33.3%" align="center" valign="top"><img src="./docs/images/07-browser-local.jpg" alt="本机常用浏览器直连" width="100%" /></td>
    <td width="33.3%" align="center" valign="top"><img src="./docs/images/08-browser-fingerprint.jpg" alt="多种指纹浏览器驱动" width="100%" /></td>
    <td width="33.3%" align="center" valign="top"><img src="./docs/images/09-accounts-bind.jpg" alt="多账号目录绑定" width="100%" /></td>
  </tr>
</table>

---

## 二、安装与快速上手教程（共 2 步，均为必装）

> **重要提示**：使用多平台一键同步功能时，**① Obsidian 插件** 与 **② Edge / Chrome 浏览器扩展** 两者均需安装。

### 第 1 步：安装 Obsidian 插件（必装）

#### 方式一：手动安装（推荐，免翻墙）
1. 前往 **[GitHub Releases 最新版本](https://github.com/jiachunzhu/obsidian-qingfa-public/releases/latest)** 下载以下 4 个插件文件：
   - `main.js`
   - `manifest.json`
   - `styles.css`
   - `THIRD-PARTY-LICENSES.txt`
2. 打开你的 Obsidian 笔记库文件夹，进入 `.obsidian/plugins/`，新建文件夹 `obsidian-qingfa`；
3. 将上述 4 个文件放入 `.obsidian/plugins/obsidian-qingfa/`；
4. 重启 Obsidian，进入 **设置 → 第三方插件**，开启 **Obsidian 轻发助手**；
5. 点击 Obsidian 左侧功能区的纸飞机图标，即可打开右侧常驻工作台。

#### 方式二：通过 BRAT 插件自动安装与更新
1. 在 Obsidian 社区插件市场安装并启用 **BRAT**；
2. 打开 BRAT 设置 → `Add Beta plugin` → 输入：`jiachunzhu/obsidian-qingfa-public`；
3. 点击添加并启用即可。

---

### 第 2 步：安装 Edge / Chrome 浏览器扩展（必装）

请配合《**Obsidian 轻发助手 — 浏览器扩展安装教程**》完成安装：
- 在线图文教程与下载：https://www.zhishita.cn/extension
- GitHub 开源仓库：https://github.com/jiachunzhu/obsidian-qingfa-extension

---

### 第 3 步：日常使用流程
1. 在平时常用的 Chrome / Edge 浏览器中提前登录好各内容平台账号；
2. 在 Obsidian 中打开任意一篇 Markdown 笔记，打开右侧 **Obsidian 轻发助手** 工作台：
   - 📱 **排版预览**：选主题、字体、H2 与字号行距，点右上角 **「📋 复制排版」** 粘贴到公众号；
   - 🚀 **多账号同步**：勾选目标平台，点 **「一键同步」** 自动填标题、传本地配图、设封面并存草稿或自动发布；
   - 🎨 **图卡**：一键生成小红书多页竖图或 `2.35:1` 公众号头图。

---

## 三、常见问题排查

- **同步时提示未连接浏览器？** 请先确认已安装并开启配套浏览器扩展，且浏览器右上角扩展弹窗显示绿色 **「已连接 Obsidian」**（默认端口 `19876`）。
- **如何避免重复发布？** 同步完成后插件会自动将结果写入笔记顶部 Frontmatter，下次续发时会自动跳过已成功平台。
- **隐私与账号安全？** 所有本地通信严格限定在 `127.0.0.1`，绝不收集、不上传任何 Cookie、账号密码或笔记正文。

---

## 开源致谢

本插件内置图卡排版与渲染引擎基于开源项目 [Joka](https://github.com/joeseesun/joka)（Copyright © 2026 向阳乔木 (Joe)，MIT License）深度适配与二次开发，完整许可声明见 [THIRD-PARTY-LICENSES.txt](./THIRD-PARTY-LICENSES.txt)。
