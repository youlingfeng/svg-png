# svg-png

可编辑的 SVG / HTML 海报，一键实时转成高清 PNG。

AI 生成作品的静态导航站：首页列出全部资源，点开即可在线查看、在线改字，或点击「导出 PNG」在浏览器里根据页面代码实时渲染出高清 PNG 并下载。

## 功能亮点

- **访客 / 线上（实时渲染 + 在线改字）**：点击导航页的「导出 PNG ⬇」或在页面右下角点「⬇ 导出 PNG」。页面会用自托管的 [html-to-image](https://github.com/bubkoo/html-to-image)（位于 `assets/lib/html-to-image.min.js`，约 20 KB，**不依赖外部 CDN**）把 `.poster` 节点按 2 倍像素比（1500×1910 px）直接绘制成 PNG 并自动下载，修改代码后导出结果即时生效，无需预先存图；离线也能用（CDN 仅作为加载失败时的兜底）。
- **在线编辑文字后再导出**：页面右下角「✎ 编辑文字」进入编辑态，可直接点击修改标签、标语、两期课程卡片、7 天计划表、期末目标等全部文案（标题艺术字为 SVG，点击后按弹框输入）；改完点「⬇ 导出 PNG」即按修改后的内容出图，支持「↺ 还原文字」一键恢复初始文案。编辑仅作用于当前浏览会话，不写回源码。
- **缩略图实时同步**：导航页左侧缩略图是 **iframe 内嵌实时预览**（加载 `index.html?render=1` 后等比缩放），页面代码一改缩略图自动同步，无需手动生图。`preview.png` 仅作 iframe 加载失败时的兜底占位图，可选地用 `export-png.bat` 刷新。

## 目录结构

```
svg-png/
├─ index.html                     # 导航首页（GitHub Pages 入口）
├─ svg-imgs.html                  # 旧入口，自动跳转到 index.html
├─ resources/
│  └─ hanjia-tifen/               # 资源：寒假提分导航图
│     ├─ index.html               # 矢量海报页面（HTML + CSS + 内联 SVG，含在线编辑 + 实时导出 PNG 逻辑）
│     └─ preview.png              # 首页缩略图兜底（由 export-png.bat 本地刷新，可选）
├─ export-png.ps1                 # 可选：用 Chrome/Edge 无头模式刷新 preview.png 兜底缩略图
├─ export-png.bat                 # 双击运行上面脚本
├─ .nojekyll                      # 关闭 GitHub Pages 的 Jekyll 处理
└─ assets/
   ├─ lib/html-to-image.min.js    # 自托管渲染库（实时导出 PNG 用，勿删）
   └─ *.svg                       # 早期从海报拆出的独立 SVG 素材（可选，未被首页引用）
```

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