// 项目数据源（可按需改为从后端获取）
export const projects = [
  {
    id: 'dashboard',
    name: '项目一：数据可视化仪表盘',
    desc: 'React + ECharts 实现的轻量仪表盘',
    cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    detail:
      '该项目基于 React 与 ECharts，包含可配置图表、深色主题、响应式布局与数据懒加载。重点优化首屏速度与图表更新性能，适合展示关键业务指标。',
    tags: ['React', 'ECharts']
  },
  {
    id: 'md-blog',
    name: '项目二：Markdown 博客',
    desc: '静态生成与搜索优化',
    cover: 'https://images.unsplash.com/photo-1515871204537-9dc77c7e3a19?q=80&w=1200&auto=format&fit=crop',
    detail:
      '支持 Markdown 渲染、目录导航、代码高亮与 RSS；通过预渲染和懒加载图片提升 SEO 与性能。',
    tags: ['React', 'SSG']
  },
  {
    id: 'img-tool',
    name: '项目三：图片优化工具',
    desc: '前端压缩与批处理',
    cover: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
    detail:
      '内置多种压缩策略（质量、分辨率、格式转换），支持批量处理与下载，兼容常见浏览器。',
    tags: ['Node', 'Tooling']
  }
];


