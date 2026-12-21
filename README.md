# svg-png

可编辑的 SVG / HTML 海报，一键实时转成高清 PNG。

AI 生成作品的静态导航站：首页列出全部资源，点开即可在线查看、在线改字，或点击「导出 PNG」在浏览器里根据页面代码实时渲染出高清 PNG 并下载。

## 功能亮点

- **访客 / 线上（实时渲染 + 在线改字）**：点击导航页的「导出 PNG ⬇」或在页面右下角点「⬇ 导出 PNG」。页面会用自托管的 [html-to-image](https://github.com/bubkoo/html-to-image)（位于 `assets/lib/html-to-image.min.js`，约 20 KB，**不依赖外部 CDN**）把 `.poster` 节点按 2 倍像素比（1500×1910 px）直接绘制成 PNG 并自动下载，修改代码后导出结果即时生效，无需预先存图；离线也能用（CDN 仅作为加载失败时的兜底）。
- **在线编辑文字后再导出**：页面右下角「✎ 编辑文字」进入编辑态，可直接点击修改标签、标语、两期课程卡片、7 天计划表、期末目标等全部文案（标题艺术字为 SVG，点击后按弹框输入）；改完点「⬇ 导出 PNG」即按修改后的内容出图，支持「↺ 还原文字」一键恢复初始文案。编辑仅作用于当前浏览会话，不写回源码。
- **缩略图实时同步**：导航页左侧缩略图是 **iframe 内嵌实时预览**（加载 `index.html?render=1` 后等比缩放），页面代码一改缩略图自动同步，无需手动生图。`preview.png` 仅作 iframe 加载失败时的兜底占位图，可选地用 `export-png.bat` 刷新。
- **招生海报模板（Logo / 二维码 / 电话可替换）**：7 张培训托管类海报共用 `assets/poster/poster-kit.js`：右下角「✎ 编辑文字」后，所有文案（标题、价格、电话、地址等）可直接点选修改；带 `data-replace` 的 Logo、二维码点击即可从本地上传图片替换；再点「⬇ 导出 PNG」即按当前内容导出 2 倍高清 PNG。
- **手机浏览器适配**：首页在 ≤720px 宽度下改为「左侧缩略图 + 右侧信息」的紧凑卡片网格，两个操作按钮整行均分，搜索框字号 16px 避免 iOS 聚焦时自动放大页面；所有海报页在 ≤790px 宽度下由 `poster-kit.js`（以及 `hanjia-tifen` 自带脚本）把 `(视口宽 - 16) / 750` 算成纯数字写入 `--kit-scale`，用 `zoom: var(--kit-scale)` 等比缩放到屏宽居中，不依赖 `calc` 除法，iOS Safari、微信内置浏览器、安卓 Chrome 均可正常显示；底部按钮与安全区（`env(safe-area-inset-bottom)`）保持间距，导出 PNG 时临时恢复 750px 原始宽度，手机端导出的仍是 1500px 宽 2 倍高清图。

## 资源列表

| 菜单名 | 路径 | 可替换项 |
| --- | --- | --- |
| 寒假提分导航图 | `resources/hanjia-tifen/` | 全部文案（SVG 艺术字弹框输入） |
| 暑期托管班招生 | `resources/summer-care/` | 二维码、电话、全部文案 |
| 寒假托管班招生 | `resources/winter-care/` | Logo、二维码、电话、全部文案 |
| 辅导特训营寒假班 | `resources/winter-camp/` | 二维码、电话、地址、全部文案 |
| 名师辅导班 | `resources/famous-teacher/` | Logo、二维码、全部文案 |
| 绘画班招生 | `resources/art-class/` | 二维码、电话、地址、全部文案 |
| 开挂学英语 | `resources/english-class/` | Logo、二维码、全部文案 |
| 书法培训招生 | `resources/calligraphy/` | Logo、二维码、全部文案 |

## 目录结构

```
svg-png/
├─ index.html                     # 导航首页（GitHub Pages 入口）
├─ svg-imgs.html                  # 旧入口，自动跳转到 index.html
├─ resources/
│  ├─ hanjia-tifen/               # 资源：寒假提分导航图（独立整套逻辑）
│  │  ├─ index.html
│  │  └─ preview.png              # 首页缩略图兜底（由 export-png.bat 本地刷新，可选）
│  ├─ summer-care/                # 暑假托管班招生
│  ├─ winter-care/                # 寒假托管班招生
│  ├─ winter-camp/                # 辅导特训营寒假班
│  ├─ famous-teacher/             # 名师辅导班
│  ├─ art-class/                  # 绘画班招生
│  ├─ english-class/              # 开挂学英语
│  └─ calligraphy/                # 书法培训招生
├─ export-png.ps1                 # 可选：用 Chrome/Edge 无头模式刷新 preview.png 兜底缩略图
├─ export-png.bat                 # 双击运行上面脚本
├─ .nojekyll                      # 关闭 GitHub Pages 的 Jekyll 处理
└─ assets/
   ├─ lib/html-to-image.min.js    # 自托管渲染库（实时导出 PNG 用，勿删）
   ├─ poster/                     # 招生海报通用工具包
   │  ├─ poster-kit.css           # 海报页底 / 编辑态高亮 / 底部按钮条
   │  ├─ poster-kit.js            # 改字、换图、导出 PNG、?render=1 / ?export=1 / ?debug=1
   │  ├─ ph-logo.svg              # 旧 Logo 占位图（透明底虚线框，现海报已改用品牌 Logo，仅留作备用）
   │  └─ ph-qr.svg                # 二维码占位图
   ├─ characters/                 # 3D Q 版人物透明贴纸（6 张，各海报顶部人物）
   ├─ brands/fengge/              # 品牌 Logo：锋格托管（见下方「品牌 Logo」）
   └─ *.svg                       # 早期从海报拆出的独立 SVG 素材（可选，未被首页引用）
```

## 品牌 Logo：锋格托管

创意概念 **「方格里的锋芒勾」**：圆角方格 + 淡网格 =「格」（格物、规范、格子间）；一笔上扬的白色勾 =「锋」（笔锋、冲刺、作业打勾），右上角金色四角星是「锋芒」，尾巴挑出格子的斜线表示锋芒藏不住。主色为托管蓝（`#3fa4ff → #1556c9`），点缀橙黄 `#ffc23d`。

文件在 `assets/brands/fengge/`，每款都有矢量 `.svg`（透明底、可改色改字）和 2 倍透明 `.png`（可直接点海报里的 Logo 上传替换）：

| 文件 | 规格 | 适用场景 |
| --- | --- | --- |
| `fengge-logo.svg / .png` | 1200×400（PNG 2400×800） | 主标（图形 + 锋格托管 + 标语），浅色 / 白色背景 |
| `fengge-logo-white.svg / .png` | 1200×400（PNG 2400×800） | 反白版，深色、蓝色、照片等深/花背景 |
| `fengge-logo-compact.svg / .png` | 900×320（PNG 1800×640） | 紧凑版（图形 + 锋格托管），海报顶部 Logo 位、小尺寸 |
| `fengge-mark.svg / .png` | 260×260（PNG 1040×1040） | 纯图形标，头像、角标、贴纸 |
| `fengge-showcase.png` | 1320×710 | 各版本在浅色 / 深色 / 蓝色背景上的效果总览 |

标语：**用心托管 · 格外出彩**（英文 `FENGGE AFTER-SCHOOL CARE`）。改文案或配色直接编辑 SVG 里的 `<text>` 与渐变 `stop-color`。

### FG 折纸字母标系列（参考 `E:\WorkMaterials\icons\fg-logo1.jpg`）

按参考图的深蓝底 + 蓝色 **F** + 金色 **G** 折纸字母标重新用矢量绘制：F 由带折面的顶横和刀锋般的撇组成，G 是带尖锋和收锋尾的几何回环，周围点缀金色四角星芒；配色为深空蓝 `#0b1a33` + 天蓝 `#8fc0ff → #4f8ff2` + 香槟金 `#ffe4a3 → #eeb652`。透明底 SVG 可任意缩放，PNG 为 2 倍透明底，可直接上传替换海报 Logo 位。

| 文件 | 规格 | 适用场景 |
| --- | --- | --- |
| `fengge-fg-logo.svg / .png` | 1200×400（PNG 2400×800） | 横版主标（FG 图形 + 锋格托管 + 标语），浅色 / 白色背景，深蓝字 |
| `fengge-fg-logo-white.svg / .png` | 1200×400（PNG 2400×800） | 横版反白版，深色、蓝色、照片等背景（图形带投影） |
| `fengge-fg-mark.svg / .png` | 640×640（PNG 1280×1280） | 纯 FG 图形 + 星芒，透明底，可叠在深色页眉 / 图片上 |
| `fengge-fg-mark-dark.svg / .png` | 640×640（PNG 1280×1280） | 深蓝圆角方形 App 图标，微信头像、开屏、角标首选 |
| `fengge-fg-showcase.png` | 1320×712 | 各版本在浅色 / 深色 / 蓝色背景上的效果总览 |

### 海报已嵌入的 Logo 版本

全部 8 张海报已直接引用 FG 折纸字母标系列（相对路径 `../../assets/brands/fengge/…`，SVG 矢量，导出 PNG 时自动内联）；7 张招生海报仍保留 `data-replace="Logo"`，点 Logo 即可上传自己的图片替换：

| 海报 | 页眉底色 | 使用的版本 | 位置 |
| --- | --- | --- | --- |
| 暑期托管班（summer-care） | 浅灰格 | `fengge-fg-logo.svg`（深蓝字） | 左上角，标题上方 |
| 寒假托管班（winter-care） | 蓝色渐变 | `fengge-fg-logo-white.svg`（反白） | 左上角，标签上方（原文字品牌行已移除） |
| 辅导特训营寒假班（winter-camp） | 白色内容纸 | `fengge-fg-logo.svg`（深蓝字） | 内容纸右上角 |
| 名师辅导班（famous-teacher） | 粉橙渐变浅底 | `fengge-fg-logo.svg`（深蓝字） | 左上角，人物贴纸已下移避让 |
| 绘画班招生（art-class） | 天蓝底 | `fengge-fg-logo-white.svg`（反白） | 左上角，标题区整体下移 |
| 开挂学英语（english-class） | 橙色顶条 | `fengge-fg-logo-white.svg`（反白） | 左上角 |
| 书法培训招生（calligraphy） | 米白宣纸 | `fengge-fg-logo.svg`（深蓝字） | 顶栏左侧（原公司名称文字已移除） |
| 寒假提分导航图（hanjia-tifen） | 蓝天渐变 | `fengge-fg-logo-white.svg`（反白） | 页眉左上角、期次标签上方（无 `data-replace`，改 Logo 需直接改 `src`） |

选版规则：浅色 / 白底用深蓝字版 `fengge-fg-logo.svg`，深色 / 蓝 / 橙 / 彩底用反白版 `fengge-fg-logo-white.svg`（图形自带投影，避免金 G 被暖色底吞掉）。

## 招生海报怎么写新的一页

1. 在 `resources/<slug>/index.html` 引入 `../../assets/poster/poster-kit.css` 与 `poster-kit.js`，页面主体用 `<main class="poster">…</main>`，宽 750px、高度自适应。
2. 需要可改的文字加 `data-edit`；需要可替换的图片写成 `<img data-replace="Logo" src="../../assets/brands/fengge/fengge-fg-logo.svg">`（浅色底用深蓝版，深色 / 彩底换 `fengge-fg-logo-white.svg`；二维码同理用 `ph-qr.svg`）。
3. 页面底部写 `<script>window.POSTER_KIT = { fileName: '导出文件名.png' };</script>`。
4. 在根目录 `index.html` 的 `RESOURCES` 追加一条（`html` 指向页面，`export` 指向 `页面?export=1`，`png` 可留空，缩略图走 iframe 实时预览）。

## 部署到 GitHub Pages

1. 本目录已关联仓库 `git@github.com:youlingfeng/svg-png.git`（分支 `main`）。
2. 推送代码：
   ```bash
   git add .
   git commit -m "feat: editable svg poster nav with realtime png export"
   git push -u origin main
   ```
3. 仓库 **Settings → Pages → Build and deployment**：Source 选 `Deploy from a branch`，Branch 选 `main`、目录 `/ (root)`，保存。
4. 稍等 1–2 分钟，访问 `https://youlingfeng.github.io/svg-png/`。

全部链接均为相对路径，本地 `file://` 双击打开和线上访问都能正常工作。

## 更新 / 新增资源

- **修改画面后重新出图**：双击 `export-png.bat`，脚本会用本机 Chrome 或 Edge 无头模式，按页面高度把 `resources\hanjia-tifen\index.html` 截成 `preview.png`（仅兜底缩略图，非必需）。
- **新增一个资源**：
  1. 新建 `resources/<资源名>/`，放入 `index.html`（页面）与可选的 `preview.png`；
  2. 在根目录 `index.html` 底部的 `RESOURCES` 数组追加一条（`html` 指向页面，`export` 指向 `页面?export=1`）；
  3. 如需兜底缩略图，在 `export-png.ps1` 的 `$items` 追加一行，运行 `export-png.bat`。