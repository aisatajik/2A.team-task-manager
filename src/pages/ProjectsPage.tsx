import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ProjectForm from '../components/ProjectForm';
import { addProject, deleteProject, getProjects, updateProject } from '../services/projectService';
import { getTasks } from '../services/taskService';
import type { Project } from '../types';
import { formatDateFa } from '../utils/dates';

export default function ProjectsPage() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const [projects, setProjects] = useState(getProjects);
  const [editing, setEditing] = useState<Project | null>(null);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState('');
  const isAdmin = currentUser?.role === 'admin';
  const taskCounts = useMemo(() => {
    const tasks = getTasks();
    return new Map(projects.map((project) => [project.id, tasks.filter((task) => task.projectId === project.id).length]));
  }, [projects]);
  const visible = projects.filter((project) => (project.title + ' ' + project.description).toLowerCase().includes(query.trim().toLowerCase()));
  const refresh = () => setProjects(getProjects());

  const save = (values: { title: string; description: string }) => {
    try {
      if (editing) { updateProject(editing.id, values); showToast('تغییرات پروژه ذخیره شد', 'success'); }
      else { addProject(values); showToast('پروژه ساخته شد', 'success'); }
      setEditing(null); setCreating(false); refresh();
    } catch (error) { showToast(error instanceof Error ? error.message : 'ذخیره پروژه انجام نشد', 'error'); }
  };
  const remove = (project: Project) => {
    if (!window.confirm('پروژه و تمام تسک‌های آن حذف شوند؟')) return;
    deleteProject(project.id); refresh(); showToast('پروژه حذف شد', 'info');
  };

  return <>
    <div className="page-header">
      <div><h1>پروژه‌های تیم</h1><p className="muted">پروژه‌ها و وظایف اعضای تیم را مدیریت کنید.</p></div>
      {isAdmin && <button className="btn btn-primary" type="button" onClick={() => { setEditing(null); setCreating(!creating); }}>+ پروژه جدید</button>}
    </div>
    {(creating || editing) && <ProjectForm key={editing?.id ?? 'new'} initialProject={editing ?? undefined} onSave={save} onCancel={() => { setCreating(false); setEditing(null); }} />}
    <div className="field project-search"><label htmlFor="project-search">جستجوی پروژه</label><input id="project-search" type="search" placeholder="نام یا توضیحات پروژه..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
    {visible.length === 0 ? <div className="card empty-state"><h2>{projects.length === 0 ? 'هنوز پروژه‌ای ساخته نشده' : 'نتیجه‌ای پیدا نشد'}</h2><p className="muted">{projects.length === 0 ? 'مدیر تیم می‌تواند اولین پروژه را ایجاد کند.' : 'عبارت جستجو را تغییر دهید.'}</p></div> :
      <div className="grid">{visible.map((project) => <article key={project.id} className="card project-card">
        <div className="project-card-top"><span className="badge badge-medium">{(taskCounts.get(project.id) ?? 0).toLocaleString('fa-IR')} تسک</span><small className="muted">{formatDateFa(project.createdAt)}</small></div>
        <h2>{project.title}</h2><p className="muted project-description">{project.description || 'بدون توضیحات'}</p>
        <div className="project-card-actions"><Link to={'/projects/' + project.id} className="btn btn-primary">مشاهده تسک‌ها</Link>
          {isAdmin && <button className="btn btn-ghost btn-sm" type="button" onClick={() => { setCreating(false); setEditing(project); }}>ویرایش</button>}
          {isAdmin && <button className="btn btn-danger btn-sm" type="button" onClick={() => remove(project)}>حذف</button>}
        </div>
      </article>)}</div>}
  </>;
}
