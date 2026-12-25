# Obsidian 轻发助手

> 写完即发：深度嵌入 Obsidian 的一站式创作与分发插件——**杂志级公众号排版预览 · 主流平台零图床一键同步 · 全功能图卡工作室**

- 官方网站：[www.zhishita.cn/qingfa](https://www.zhishita.cn/qingfa)
- 配套浏览器扩展（**必装**）：[jiachunzhu/obsidian-qingfa-extension](https://github.com/jiachunzhu/obsidian-qingfa-extension)
- 当前版本：`v4.6.6`
- 支持系统：Windows / macOS（Obsidian 桌面端 `1.4.0+`）

---

## 核心功能与界面实拍

### 1. 📱 杂志级公众号排版预览
- 内置 **24 套分类主题**（经典阅读 / 高端杂志 / 主流媒体 / 清新治愈）、**14 款纯内联 CSS H2 标题**、**18 款书刊与系统字体**；
- 支持「紧凑 / 舒适 / 大气」三档呼吸感，字号、行距、字距均支持快捷档位与自定义数值；支持中英文自动加空格、Mac 代码框与左右实时同步滚动；
- 真实手机框实时预览，点击右上角「📋 复制排版」直接带内联样式粘入公众号后台。

<p align="center">
  <img src="./docs/images/01-preview.jpg" alt="公众号实时排版预览" width="420" />
</p>

---

### 2. 🚀 主流图文平台一键同步（抖音、视频号开发中）
- 目前已支持 **微信公众号、知乎、百家号、搜狐号、今日头条** 等主流内容平台，**抖音、视频号正在开发中**，后续持续扩展接入；
- **零图床本地直传**：无需折腾 OSS 或第三方图床，笔记配图支持 `+头图 / +光标 / +均布 / +尾图` 快捷插入，同步时自动无损上传并设置单图封面；
- 支持 **存草稿（手动复核）** 与 **自动发布**，同步结果自动回写 Frontmatter 台账，续发自动跳过已成功平台。

<p align="center">
  <img src="./docs/images/02-sync.jpg" alt="主流平台一键同步" width="420" />
</p>

---

### 3. 🎨 内置全功能图卡工作室
- **多比例一键切换**：支持 `9:16` 抖音、`3:4` 小红书、**`2.35:1` 公众号头图**、`1:1`、`16:9` 及自适应长图；
- **33 款精致版式风格**：纯净画布、美术馆、大刊封面、单向历、包豪斯海报、酸性刊物、灵感小票、黑金典藏等；
- **高效内容编辑**：顶部常驻局部文字改色栏，快捷插入标题、加粗、高亮、待办清单、引用、双语原文、`↕ 空行`、流程图、表格、隐私打码与一键脱敏；
- **高级背景与材质**：支持设计 / 纯色 / 渐变 / 流光 / 丝绸背景配色、自定义起止色与角度，以及纯白 / 宣纸 / 毛玻璃 / 暗黑内卡材质。

| 多比例封面与实时预览 | 33 款精选版式风格 |
| :---: | :---: |
| <img src="./docs/images/03-joka-ratios.jpg" alt="图卡多比例封面" width="340" /> | <img src="./docs/images/04-joka-templates.jpg" alt="33 款精选版式" width="340" /> |

| 常驻局部改色与快捷语法 | 高级渐变背景与内卡材质 |
| :---: | :---: |
| <img src="./docs/images/05-joka-editor.jpg" alt="内容编辑与局部改色" width="340" /> | <img src="./docs/images/06-joka-bg.jpg" alt="高级背景配色与材质" width="340" /> |

---

### 4. ⚙️ 本机浏览器零配置直连 & 多账号矩阵管理
- **个人单机零折腾**：配合独立开源的 **[Edge / Chrome 浏览器扩展](https://github.com/jiachunzhu/obsidian-qingfa-extension)**，纯本机 `127.0.0.1` 通信，支持未打开浏览器时自动静音拉起；
- **多浏览器驱动兼容**：除本机常用 Chrome / Edge 外，同时支持 **比特浏览器 BitBrowser、AdsPower、Hubstudio、完全自定义 Local API 与直连 CDP**；
- **目录自动绑定与防串号**：按 Obsidian 文件夹自动绑定对应账号与窗口 ID，内置防串号词库保护。

<p align="center">
  <img src="./docs/images/07-browser-local.jpg" alt="本机常用浏览器直连" width="580" />
</p>

| 支持多种浏览器驱动 | 多账号目录自动绑定与防串号 |
| :---: | :---: |
| <img src="./docs/images/08-browser-fingerprint.jpg" alt="多种指纹浏览器驱动" width="360" /> | <img src="./docs/images/09-accounts-bind.jpg" alt="多账号目录绑定" width="360" /> |

---

## 完整安装教程（共 2 步，均为必装）

> **重要提示**：本工具由 **① Obsidian 插件** + **② Edge / Chrome 浏览器扩展** 两个独立项目配合运行，**两者均需安装**才能使用多平台一键同步功能。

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
3. 点击添加并启用即可（启用后请务必完成下方「第 2 步：安装浏览器扩展」）。

---

### 第 2 步：安装 Edge / Chrome 浏览器扩展（必装）

浏览器扩展已独立发布在开源仓库：**[jiachunzhu/obsidian-qingfa-extension](https://github.com/jiachunzhu/obsidian-qingfa-extension)**

1. 前往 **[浏览器扩展 Releases 页面](https://github.com/jiachunzhu/obsidian-qingfa-extension/releases/latest)** 下载 **`obsidian-qingfa-extension.zip`** 并解压到固定目录（解压后请勿删除）；
2. 打开 **Chrome**（地址栏输入 `chrome://extensions`）或 **Edge**（输入 `edge://extensions`），打开 **「开发者模式」** 开关；
3. 点击 **「加载未打包的扩展程序」**（Edge 为「加载解压缩的扩展」），选中解压出来的文件夹；
4. 保持桌面端 Obsidian 打开，看到绿点 **「已连接 Obsidian」** 即连接成功！

👉 详细 5 步图文安装教程请查看浏览器扩展仓库：[obsidian-qingfa-extension](https://github.com/jiachunzhu/obsidian-qingfa-extension)

---

## 开源致谢

本插件内置图卡排版与渲染引擎基于开源项目 [Joka](https://github.com/joeseesun/joka)（Copyright © 2026 向阳乔木 (Joe)，MIT License）深度适配与二次开发，完整许可声明见 [THIRD-PARTY-LICENSES.txt](./THIRD-PARTY-LICENSES.txt)。
