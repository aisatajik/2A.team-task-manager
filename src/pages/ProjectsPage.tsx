// ⚠️ صفحه‌ی موقت: این صفحه کار هم‌گروهی است (ساخت پروژه و لیست پروژه‌ها)
// و موقع merge با نسخه‌ی او جایگزین می‌شود. فقط برای تست فیلتر و یادآوری ساخته شده.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KEYS, getItem } from '../services/storage';
import { getUsers } from '../services/userService';
import type { Project } from '../types';
import { seedDemoData } from '../utils/demoData';
import { formatDateFa } from '../utils/dates';

export default function ProjectsPage() {
  const { currentUser } = useAuth();
  const [projects, setProjects] = useState(() => getItem<Project[]>(KEYS.projects, []));

  const handleSeed = () => {
    if (!currentUser) return;
    seedDemoData(currentUser, getUsers());
    setProjects(getItem<Project[]>(KEYS.projects, []));
  };

  return (
    <>
      <div className="page-header">
        <h1>پروژه‌ها</h1>
        <button type="button" className="btn btn-ghost" onClick={handleSeed}>
          افزودن داده‌ی آزمایشی
        </button>
      </div>

      <p className="alert alert-info">
        این صفحه موقتی است و بخش هم‌گروهی جایگزینش می‌کند. دکمه‌ی بالا یک پروژه با چند تسک نمونه می‌سازد.
      </p>

      {projects.length === 0 ? (
        <p className="muted">هنوز پروژه‌ای وجود ندارد.</p>
      ) : (
        <div className="grid">
          {projects.map((project) => (
            <Link key={project.id} to={`/projects/${project.id}`} className="card project-card">
              <h3>{project.title}</h3>
              <p className="muted">{project.description}</p>
              <small className="muted">ایجاد: {formatDateFa(project.createdAt)}</small>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
