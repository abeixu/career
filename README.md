# Career

[访问知识库](https://abeixu.github.io/career/)

| 分类 | 模块与源文件 |
| --- | --- |
| 商业 | [商业框架](docs/business/markets/index.md) · [行业问题](docs/business/industries/index.md) · [产品](docs/business/product/index.md) · [组织和人](docs/business/people/index.md) · [专业能力](docs/business/skills/index.md) |
| 信息技术 | [计算机和互联网](docs/it/computing/index.md) · [大模型LLM](docs/it/llm/index.md) · [智能体Agent](docs/it/agent/index.md) |
| 物理技术 | [制造业](docs/physical/manufacturing/index.md) · [建筑业](docs/physical/real-estate/index.md) |
| 科学 | [数理统计学](docs/science/statistics/index.md) · [信息论](docs/science/information/index.md) |

## 写文章

每个模块对应一个文件夹。直接编辑上表中的 `index.md` 即可修改模块页。

“计算机和互联网”的[简介](docs/it/computing/index.md)和[计算机的诞生](docs/it/computing/birth.md)是两个独立页面。新增文章时，在同一文件夹中新建 Markdown 文件，用一级标题写文章名，再到 [config.mjs](docs/.vitepress/config.mjs) 的 `sidebar` 中，按阅读顺序将链接加到 `[computing.link]` 列表。

图片可以放在文章旁的 `images/` 文件夹里，用相对路径引用。要修改模块名称、分类或顺序，编辑 [catalog.mjs](docs/.vitepress/catalog.mjs)。

## 预览和发布

使用 Node.js 24。在仓库根目录运行 `npm ci` 安装依赖，再运行 `npm run dev`，打开终端显示的本地地址。用 `npm run build` 和 `npm test` 检查页面。

推送到 `main` 后，[GitHub Actions](https://github.com/abeixu/career/actions) 会自动构建、检查并发布到 GitHub Pages。这个仓库和网站均公开可见。

网站用 [VitePress](https://vitepress.dev/) 搭建，首页分组与卡片布局参考 [LinhoNotes](https://notes.linho.cc/)。
