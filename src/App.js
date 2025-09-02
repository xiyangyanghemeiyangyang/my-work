import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, useParams, useNavigate, Link } from 'react-router-dom';
import './index.css';

const Sidebar = () => {
  const base = 'flex items-center gap-2 px-3 py-2 rounded-base hover:bg-slate-800/60 transition-colors';
  const active = 'text-primary-400 bg-slate-800/60';
  return (
    <aside className="h-full w-64 border-r border-slate-800 bg-slate-900/40">
      <div className="px-4 py-5 border-b border-slate-800">
        <div className="text-lg font-semibold">我的作品集</div>
        <div className="text-sm text-slate-400">Portfolio</div>
      </div>
      <nav className="p-3 space-y-1">
        <NavLink to="/" end className={({ isActive }) => `${base} ${isActive ? active : 'text-slate-200'}`}>主页</NavLink>
        <NavLink to="/projects" className={({ isActive }) => `${base} ${isActive ? active : 'text-slate-200'}`}>项目</NavLink>
        <NavLink to="/about" className={({ isActive }) => `${base} ${isActive ? active : 'text-slate-200'}`}>关于</NavLink>
        <NavLink to="/contact" className={({ isActive }) => `${base} ${isActive ? active : 'text-slate-200'}`}>联系</NavLink>
      </nav>
      <div className="mt-auto p-3 text-xs text-slate-500">© {new Date().getFullYear()} Me</div>
    </aside>
  );
};

const PageShell = ({ title, children }) => (
  <div className="p-6">
    <h1 className="text-2xl font-semibold mb-4">{title}</h1>
    <div className="text-slate-300">{children}</div>
  </div>
);

const Home = () => (
  <PageShell title="欢迎来到我的作品集">
    这里收录了我个人完成的项目与练习，界面简洁、快速浏览。
  </PageShell>
);

const projects = [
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

const ProjectCard = ({ item }) => (
  <Link to={`/projects/${item.id}`} className="block card hover:border-slate-600 transition-colors">
    <div className="aspect-[16/9] w-full overflow-hidden rounded-t-base border-b border-slate-800">
      <img src={item.cover} alt={item.name} className="w-full h-full object-cover" />
    </div>
    <div className="p-4">
      <div className="font-medium text-slate-100">{item.name}</div>
      <div className="text-sm text-slate-400 mt-1">{item.desc}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {item.tags.map(tag => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-base border border-slate-700 text-slate-300">{tag}</span>
        ))}
      </div>
    </div>
  </Link>
);

const Projects = () => (
  <PageShell title="项目">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {projects.map(p => <ProjectCard key={p.id} item={p} />)}
    </div>
  </PageShell>
);

const About = () => (
  <PageShell title="关于我">
    前端工程师，专注于 React 生态与工程化实践，追求清爽的产品体验。
  </PageShell>
);

const Contact = () => (
  <PageShell title="联系我">
    可通过邮箱 example@mail.com 或 GitHub 与我取得联系。
  </PageShell>
);

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = projects.find(p => p.id === id);
  if (!item) {
    return (
      <PageShell title="未找到项目">
        <div className="text-slate-400">项目不存在或已移除。</div>
        <button className="mt-4 px-3 py-1.5 rounded-base border border-slate-700 hover:border-slate-600" onClick={() => navigate(-1)}>返回</button>
      </PageShell>
    );
  }
  return (
    <div className="p-6">
      <button className="mb-4 text-sm text-slate-400 hover:text-slate-200" onClick={() => navigate(-1)}>← 返回</button>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="aspect-[16/9] border-b border-slate-800">
            <img src={item.cover} alt={item.name} className="w-full h-full object-cover" />
          </div>
          <div className="p-5">
            <h2 className="text-xl font-semibold text-slate-100">{item.name}</h2>
            <p className="mt-2 text-slate-300 leading-7">{item.detail}</p>
            <div className="mt-4 flex gap-2 flex-wrap">
              {item.tags.map(tag => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded-base border border-slate-700 text-slate-300">{tag}</span>
              ))}
            </div>
          </div>
        </div>
        <aside className="card p-5 h-max">
          <div className="text-sm text-slate-400">项目信息</div>
          <ul className="mt-3 space-y-2 text-slate-300 text-sm">
            <li>状态：已完成</li>
            <li>技术栈：{item.tags.join(' / ')}</li>
          </ul>
          <Link to="/projects" className="mt-4 inline-block text-primary-400 hover:text-primary-300">查看所有项目 →</Link>
        </aside>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <div className="h-screen flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
