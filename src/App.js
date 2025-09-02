import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useParams, useNavigate, Link } from 'react-router-dom';
import './index.css';
import { projects } from './note';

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

const Home = () => {
  const phrases = useMemo(() => ['前端工程师', 'React & TypeScript', 'AI 应用探索', '数据可视化'], []);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [featuredIndex, setFeaturedIndex] = useState(0);

  useEffect(() => {
    const full = phrases[phraseIndex];
    setTyped('');
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(t);
        setTimeout(() => setPhraseIndex((p) => (p + 1) % phrases.length), 1400);
      }
    }, 60);
    return () => clearInterval(t);
  }, [phraseIndex, phrases]);

  useEffect(() => {
    const id = setInterval(() => setFeaturedIndex((n) => (n + 1) % projects.length), 3000);
    return () => clearInterval(id);
  }, []);

  const featured = projects[featuredIndex];

  return (
    <div className="p-6 animate-[fadeIn_400ms_ease-out]">
      <style>{`@keyframes fadeIn{from{opacity:.0;transform:translateY(4px)}to{opacity:1;transform:none}}`}</style>
      <div className="mb-6">
        <div className="text-3xl md:text-4xl font-semibold text-slate-100">你好，我是 喜羊羊</div>
        <div className="mt-2 text-slate-400">专注于简洁、可维护与高性能的前端产品</div>
        <div className="mt-2 text-primary-400 text-sm">
          {typed}
          <span className="inline-block w-[8px] h-[1.2em] align-[-3px] bg-primary-400 ml-1 animate-pulse" />
        </div>
      </div>

      <div>
        <div className="text-sm text-slate-400 mb-2">个人标签</div>
        <div className="flex flex-wrap gap-2">
          {['前端工程师','React','TypeScript','Node.js','AI 应用','数据可视化','工程化','UI/UX'].map(tag => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-base border border-slate-700 text-slate-300 transition-colors hover:border-slate-600">{tag}</span>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <div className="text-sm text-slate-400 mb-2">精选项目</div>
        <div className="card overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="md:col-span-2 border-b md:border-b-0 md:border-r border-slate-800">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img src={featured.cover} alt={featured.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="p-5">
              <div className="text-slate-100 font-medium">{featured.name}</div>
              <div className="text-sm text-slate-400 mt-1">{featured.desc}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {featured.tags.map(t => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded-base border border-slate-700 text-slate-300">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                <button className="px-2 py-1 rounded-base border border-slate-700 hover:border-slate-600" onClick={() => setFeaturedIndex(i => (i - 1 + projects.length) % projects.length)}>上一项</button>
                <button className="px-2 py-1 rounded-base border border-slate-700 hover:border-slate-600" onClick={() => setFeaturedIndex(i => (i + 1) % projects.length)}>下一项</button>
                <span className="ml-auto">{featuredIndex + 1} / {projects.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 数据来源见 ./note.js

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
    前端工程实习生，专注于 React 生态与工程化实践，追求清爽的产品体验。
  </PageShell>
);

const Contact = () => (
  <PageShell title="联系我">
    可通过邮箱 f2298594536@outlook.com 或 GitHub 与我取得联系。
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
