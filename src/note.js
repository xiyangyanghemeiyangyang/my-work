// 项目数据源（可按需改为从后端获取）
export const projects = [
  {
    id: 'dashboard',
    name: '项目一：答案之书小程序',
    desc: 'React + DeepSeek大模型API引入',
    cover: './image/答案之书.jpg',
    detail:
      '该项目基于 React 与 DeepSeek大模型API引入,完成了AI对话的功能，和随机答案的生成。',
    tags: ['React', 'DeepSeek']
  },
  {
    id: 'md-blog',
    name: '项目二：备忘录小网站',
    desc: '简单的页面渲染和数据存储',
    cover: './image/备忘录.jpg',
    detail:
      '微信云函数的存储，数据的展示和添加，数据的删除和修改。',
    tags: ['React', '云函数']
  },
  {
    id: 'img-tool',
    name: '项目三：工作报告小程序',
    desc: '实现管理员批阅系统，支持Markdown格式反馈',
    cover: './image/工作报告.jpg',
    detail:
      '独立开发包含用户认证、报告填写、数据查询等功能的完整工作流，实现100%数据权限隔离',
    tags: ['Vue', '阿里云数据库']
  }
];


