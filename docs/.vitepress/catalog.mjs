// Each link corresponds to a directory under docs/ containing an index.md.
export const groups = [
  {
    id: 'business',
    title: '商业',
    modules: [
      { title: '商业问题', link: '/business/markets/', summary: '需求、定价、竞争与商业模式。' },
      { title: '组织和人', link: '/business/people/', summary: '组织中的分工、协作与激励。' }
    ]
  },
  {
    id: 'it',
    title: '信息技术',
    modules: [
      { title: '计算机和互联网', link: '/it/computing/', summary: '从计算机的诞生到移动互联网。' },
      { title: '大模型LLM', link: '/it/llm/', summary: '大语言模型的训练、推理与应用。' },
      { title: '智能体Agent', link: '/it/agent/', summary: '任务规划、记忆与工具调用。' }
    ]
  },
  {
    id: 'physical',
    title: '物理技术',
    modules: [
      { title: '制造业', link: '/physical/manufacturing/', summary: '材料、工艺与工业自动化。' },
      { title: '房地产', link: '/physical/real-estate/', summary: '土地开发、建筑与住房市场。' }
    ]
  },
  {
    id: 'science',
    title: '科学',
    modules: [
      { title: '信息论', link: '/science/information/', summary: '信息熵、编码与通信。' },
      { title: '概率论与统计学', link: '/science/statistics/', summary: '随机现象、概率模型与统计推断。' }
    ]
  }
]
