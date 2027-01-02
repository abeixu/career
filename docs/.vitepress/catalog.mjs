// Each link corresponds to a directory under docs/ containing an index.md.
export const groups = [
  {
    id: 'business',
    title: '商业',
    modules: [
      { title: '商业框架', link: '/business/markets/' },
      { title: '行业问题', link: '/business/industries/' },
      { title: '产品', link: '/business/product/' },
      { title: '组织和人', link: '/business/people/' },
      { title: '专业能力', link: '/business/skills/' }
    ]
  },
  {
    id: 'it',
    title: '信息技术',
    modules: [
      { title: '智能体', link: '/it/agent/' },
      { title: '大语言模型', link: '/it/llm/' },
      { title: '计算机和互联网', link: '/it/computing/' }
    ]
  },
  {
    id: 'physical',
    title: '物理技术',
    modules: [
      { title: '建筑业', link: '/physical/real-estate/' },
      { title: '制造业', link: '/physical/manufacturing/' }
    ]
  },
  {
    id: 'science',
    title: '科学',
    modules: [
      { title: '信息论', link: '/science/information/' },
      { title: '数理统计学', link: '/science/statistics/' }
    ]
  }
]
