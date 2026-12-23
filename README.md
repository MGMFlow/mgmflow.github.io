# Academic Research Project Page

一套可直接本地预览、可部署到 GitHub Pages 的单篇论文展示网站模板。整体采用 Nerfies 风格的学术项目页布局：居中标题与作者信息、资源入口、Teaser、Abstract、Overview、Method、Experimental Results、视频演示和 BibTeX。

本模板是独立编写的静态 HTML/CSS/JavaScript 项目，不需要 Node.js、数据库、后端服务或构建步骤。页面内容目前使用明确标注的占位文字和占位 SVG，不代表任何真实论文或实验结果。

## 1. 项目结构

```text
research-project-page/
├── index.html                      # 页面内容：标题、作者、摘要、方法、结果等
├── README.md                       # 本说明文件
├── LICENSE                         # 本模板代码的 MIT License
├── .nojekyll                       # 告诉 GitHub Pages 不运行 Jekyll 处理
├── robots.txt                      # 搜索引擎爬虫规则
└── assets/
    ├── css/style.css               # 页面布局、字体、颜色和响应式样式
    ├── js/main.js                  # BibTeX 复制交互
    ├── images/                     # 占位图片、favicon、社交分享图
    ├── papers/README.md            # 论文 PDF 放置说明
    └── videos/README.md            # 演示视频放置说明
```

## 2. 本地预览

需要 Python 3。无需安装额外 Python 包。

在项目根目录打开终端，运行：

```bash
python -m http.server 8000
```

浏览器访问：

```text
http://localhost:8000
```

停止预览时，在终端按 `Ctrl + C`。

> 不建议直接双击 `index.html` 作为最终检查方式。使用本地 HTTP 服务更接近网站实际运行环境。

## 3. 首先修改哪些内容

打开 `index.html`，搜索 `TODO`。主要修改点如下：

| 位置 | 需要替换的内容 |
|---|---|
| TODO 1 | 会议/期刊名称和年份 |
| TODO 2 | 论文标题 |
| TODO 3 | 作者姓名、个人主页链接、机构和单位编号 |
| TODO 4 | 论文 Abstract 原文 |
| TODO 5 | 研究背景、动机和核心贡献概述 |
| TODO 6 | 方法说明、模块名称和模块职责 |
| TODO 7 | 真实实验图、定量结果和定性结果 |
| TODO 8 | 正确的 BibTeX 引用 |

页面中的 `Your Research Project Title`、`Author One`、`Component One` 等内容均为占位符，正式发布前请替换。

## 4. 替换图片

将你的论文图片放入 `assets/images/`。最简单的方式是沿用现有文件名，直接覆盖对应占位文件：

- `teaser-placeholder.svg`：论文首页主视觉图。建议使用横向高分辨率图。
- `overview-placeholder.svg`：研究问题与整体方案概览。
- `method-placeholder.svg`：方法框架图。
- `results-placeholder.svg`：主要实验结果。
- `result-detail-placeholder.svg`：额外实验、消融或定性对比。

如果希望保留原始占位图，也可以新增图片文件，然后修改 `index.html` 中对应的 `src` 路径。论文框架图优先使用 SVG 或高分辨率 PNG；上传前建议压缩图片，避免页面加载过慢。

## 5. 添加演示视频

### 本地 MP4

将视频放到 `assets/videos/demo.mp4`。然后在 `index.html` 的 `Video Demonstration` 部分，找到 `media-placeholder` 区块，将它替换为：

```html
<video class="demo-video" controls playsinline preload="metadata"
       poster="assets/images/teaser-placeholder.svg">
  <source src="assets/videos/demo.mp4" type="video/mp4">
  Your browser does not support HTML video.
</video>
```

建议使用 H.264 编码的 MP4。视频文件较大时，不建议直接放入 Git 仓库；可以考虑使用 YouTube 或其他视频托管服务。

### YouTube 嵌入

把占位区块替换成下面的响应式 iframe，并将 `VIDEO_ID` 替换成真实视频 ID：

```html
<div class="video-embed">
  <iframe
    src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
    title="Project demonstration video"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen>
  </iframe>
</div>
```

如使用 YouTube iframe，可在 `assets/css/style.css` 末尾增加：

```css
.video-embed {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 12px;
}
.video-embed iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
```

## 6. 添加论文 PDF

将论文文件放到：

```text
assets/papers/paper.pdf
```

然后在 `index.html` 的 `Paper` 区块中，将说明卡片替换成下载链接，例如：

```html
<a class="resource-button" href="assets/papers/paper.pdf" target="_blank" rel="noopener">
  Download paper (PDF)
</a>
```

也可以使用浏览器 PDF viewer：

```html
<iframe
  src="assets/papers/paper.pdf"
  title="Full paper PDF"
  width="100%"
  height="720"
  style="border: 1px solid #e7ebef; border-radius: 12px;">
</iframe>
```

## 7. 修改 BibTeX

在 `index.html` 中搜索 `id="bibtex-code"`，将代码块内容替换为论文的正式 BibTeX。页面已实现 Copy BibTeX 按钮，无需修改 JavaScript。

## 8. 部署到 GitHub Pages

### 方式 A：网页上传

1. 在 GitHub 创建一个新的 **Public** 仓库，例如 `my-paper-project`。
2. 将本项目目录中的全部文件和文件夹上传到仓库根目录。注意：`index.html` 必须位于仓库根目录。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中，将 Source 设置为 **Deploy from a branch**。
5. Branch 选择 `main`，目录选择 `/(root)`，然后点击 Save。
6. 等待 GitHub Pages 完成发布。首次发布可能需要几分钟。

项目网站地址通常是：

```text
https://你的GitHub用户名.github.io/仓库名/
```

### 方式 B：使用 Git 命令上传

在项目根目录执行：

```bash
git init
git add .
git commit -m "Initial research project page"
git branch -M main
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

然后按照方式 A 的第 3–5 步开启 GitHub Pages。

之后每次修改网站，执行：

```bash
git add .
git commit -m "Update project page"
git push
```

GitHub Pages 会自动重新发布。

## 9. 发布前检查

- [ ] 替换论文标题、作者、机构和会议/期刊信息。
- [ ] 替换 Abstract、Overview 和 Method 中的占位文字。
- [ ] 替换所有占位图片，并检查图片清晰度。
- [ ] 添加真实演示视频或删除视频区块。
- [ ] 添加真实论文 PDF 或删除未使用的 Paper 区块。
- [ ] 填入真实代码仓库、数据集和补充材料链接。
- [ ] 更新准确的 BibTeX。
- [ ] 在桌面和手机尺寸下分别检查页面。
- [ ] 确认没有未替换的 `TODO`、示例作者或虚构实验结果。
- [ ] 确认公开仓库中没有密钥、隐私信息或不应公开的文件。

## 10. 技术说明与致谢

- 纯静态 HTML、CSS 和 JavaScript；无构建步骤。
- 所有站内资源使用相对路径，适用于 `username.github.io/repository/` 形式的 GitHub Pages 项目站点。
- 视觉布局参考学术论文项目页常见的 Nerfies 风格；本项目不包含 Nerfies 的论文内容、图片或视频素材。
- 本模板自有代码使用 MIT License，详见 `LICENSE`。
