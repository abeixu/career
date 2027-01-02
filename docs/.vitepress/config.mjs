import { defineConfig } from 'vitepress'
import { groups } from './catalog.mjs'

const modulePages = new Map(groups.flatMap(group =>
  group.modules.map(item => [item.link.slice(1) + 'index.md', { ...item, category: group.title }])
))
const computing = modulePages.get('it/computing/index.md')

export default defineConfig({
  base: '/career/',
  lang: 'zh-CN',
  title: 'Career',
  description: '商业、信息技术、物理技术与科学笔记',
  themeConfig: {
    siteTitle: false, // Layout supplies the current module title or the site name.
    nav: [
      { text: '目录', items: groups.map(group => ({ text: group.title, link: '/#' + group.id })) },
      { component: 'ShareLink' }
    ],
    sidebar: {
      [computing.link]: [
        { text: '简介', link: computing.link },
        { text: '计算机的诞生', link: computing.link + 'birth' }
      ],
      '/': groups.map(group => ({
        text: group.title,
        items: group.modules.map(item => ({ text: item.title, link: item.link }))
      }))
    },
    docFooter: { prev: '上一篇', next: '下一篇' },
    outline: { label: '本页大纲', level: [2, 3] },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    skipToContentLabel: '跳至正文',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换至浅色模式',
    darkModeSwitchTitle: '切换至深色模式',
    notFound: {
      title: '页面未找到',
      quote: '此页面不存在或已移动。',
      linkLabel: '返回首页',
      linkText: '返回首页'
    },
    search: {
      provider: 'local',
      options: {
        detailedView: false,
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            displayDetails: '显示详情', resetButtonTitle: '清空搜索', backButtonTitle: '返回',
            noResultsText: '没有找到相关内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        },
        // VitePress uses prefix matching. Index title suffixes so searches like
        // 互联网, 统计学 or 语言模型 also work without changing the rendered document.
        _render(src, env, md) {
          const html = md.render(src, env)
          if (env.frontmatter?.search === false) return ''
          const item = modulePages.get(env.relativePath)
          if (!item) return html
          const suffixes = Array.from(item.title, (_, i) => item.title.slice(i))
          return html.replace('</h1>', () => '</h1> ' + [item.category, ...suffixes].join(' '))
        }
      }
    }
  },
  transformPageData(page) {
    if (('/' + page.relativePath).startsWith(computing.link)) {
      page.frontmatter.moduleTitle = computing.title
    } else if (modulePages.has(page.relativePath)) {
      page.frontmatter.prev = false
      page.frontmatter.next = false
    }
  }
})
