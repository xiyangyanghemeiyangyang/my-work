import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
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
  { id: 'proj-1', name: '项目一：数据可视化仪表盘', desc: 'React + ECharts 实现的轻量仪表盘', url: '#', tags: ['React', 'ECharts'] },
  { id: 'proj-2', name: '项目二：Markdown 博客', desc: '静态生成与搜索优化', url: '#', tags: ['React', 'SSG'] },
  { id: 'proj-3', name: '项目三：图片优化工具', desc: '前端压缩与批处理', url: '#', tags: ['Node', 'Tooling'] }
];

const ProjectCard = ({ item }) => (
  <a href={item.url} className="block card p-4 hover:border-slate-600 transition-colors" target="_blank" rel="noreferrer">
    <div className="flex items-start justify-between">
      <div>
        <div className="font-medium text-slate-100">{item.name}</div>
        <div className="text-sm text-slate-400 mt-1">{item.desc}</div>
      </div>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {item.tags.map(tag => (
        <span key={tag} className="text-xs px-2 py-0.5 rounded-base border border-slate-700 text-slate-300">{tag}</span>
      ))}
    </div>
  </a>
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

export default function App() {
  return (
    <BrowserRouter>
      <div className="h-screen flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
