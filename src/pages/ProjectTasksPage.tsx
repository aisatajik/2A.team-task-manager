// ⚠️ صفحه‌ی موقت: لیست تسک‌های هر پروژه کار هم‌گروهی است و با نسخه‌ی او جایگزین می‌شود.
// این نسخه فقط نشان می‌دهد TaskFilters و filterTasks چطور وصل می‌شوند.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import TaskFilters from '../components/TaskFilters';
import { KEYS, getItem } from '../services/storage';
import { getUsers } from '../services/userService';
import type { Task } from '../types';
import { formatDateFa } from '../utils/dates';
import { priorityLabels, statusLabels } from '../utils/labels';
import { emptyFilters, filterTasks } from '../utils/taskFilters';

export default function ProjectTasksPage() {
  const { projectId } = useParams();
  const [filters, setFilters] = useState(emptyFilters);

  const users = getUsers();
  const tasks = getItem<Task[]>(KEYS.tasks, []).filter((t) => t.projectId === projectId);
  const visible = filterTasks(tasks, filters);

  return (
    <>
      <div className="page-header">
        <h1>تسک‌های پروژه</h1>
        <Link to="/" className="btn btn-ghost">
          بازگشت به پروژه‌ها
        </Link>
      </div>

      <TaskFilters filters={filters} onChange={setFilters} users={users} />

      <p className="muted">
        {visible.length.toLocaleString('fa-IR')} از {tasks.length.toLocaleString('fa-IR')} تسک
      </p>

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>عنوان</th>
              <th>اولویت</th>
              <th>وضعیت</th>
              <th>مسئول</th>
              <th>مهلت</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={5} className="muted">
                  تسکی پیدا نشد.
                </td>
              </tr>
            ) : (
              visible.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>
                    <span className={`badge badge-${task.priority}`}>{priorityLabels[task.priority]}</span>
                  </td>
                  <td>{statusLabels[task.status]}</td>
                  <td>{users.find((u) => u.id === task.assigneeId)?.name ?? '—'}</td>
                  <td>{formatDateFa(task.dueDate)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
