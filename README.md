# Career

[访问知识库](https://abeixu.github.io/career/)

| 分类 | 模块与源文件 |
| --- | --- |
| 商业 | [商业问题](docs/business/markets/index.md) · [产品](docs/business/product/index.md) · [组织和人](docs/business/people/index.md) |
| 信息技术 | [计算机和互联网](docs/it/computing/index.md) · [大模型LLM](docs/it/llm/index.md) · [智能体Agent](docs/it/agent/index.md) |
| 物理技术 | [制造业](docs/physical/manufacturing/index.md) · [房地产](docs/physical/real-estate/index.md) |
| 科学 | [概率论与统计学](docs/science/statistics/index.md) · [信息论](docs/science/information/index.md) |

## 写文章

每个模块对应一个文件夹。直接编辑上表中的 `index.md` 即可修改模块页。新增独立文章时，把 Markdown 文件放在同一文件夹中，再从模块页链接过去。例如，在 `docs/it/computing/` 下新建 `birth.md`，用一级标题写文章名，然后在该目录的 `index.md` 加入以下一行。

```markdown
- [计算机的诞生](./birth.md)
```

图片可以放在文章旁的 `images/` 文件夹里，用相对路径引用。要修改模块名称、分类或顺序，编辑 [catalog.mjs](docs/.vitepress/catalog.mjs)。

## 预览和发布

使用 Node.js 24。在仓库根目录运行 `npm ci` 安装依赖，再运行 `npm run dev`，打开终端显示的本地地址。用 `npm run build` 和 `npm test` 检查页面。

推送到 `main` 后，[GitHub Actions](https://github.com/abeixu/career/actions) 会自动构建、检查并发布到 GitHub Pages。这个仓库和网站均公开可见。

网站用 [VitePress](https://vitepress.dev/) 搭建，首页分组与卡片布局参考 [LinhoNotes](https://notes.linho.cc/)。
