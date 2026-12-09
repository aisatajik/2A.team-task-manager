import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import TaskFilters from '../components/TaskFilters';
import TaskForm from '../components/TaskForm';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getProjects } from '../services/projectService';
import { addTask, deleteTask, getTasks, updateTask, updateTaskStatus } from '../services/taskService';
import { getUsers } from '../services/userService';
import type { Priority, Status, Task } from '../types';
import { formatDateFa } from '../utils/dates';
import { priorityLabels, statusLabels } from '../utils/labels';
import { emptyFilters, filterTasks, type TaskFilterState } from '../utils/taskFilters';

type TaskValues = { title: string; description: string; priority: Priority; status: Status; dueDate: string; assigneeId: string };

export default function ProjectTasksPage() {
  const { projectId } = useParams();
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const [filters, setFilters] = useState<TaskFilterState>(emptyFilters);
  const [tasks, setTasks] = useState(getTasks);
  const [editing, setEditing] = useState<Task | null>(null);
  const [creating, setCreating] = useState(false);
  const users = getUsers();
  const project = getProjects().find((item) => item.id === projectId);
  const isAdmin = currentUser?.role === 'admin';
  const projectTasks = useMemo(() => tasks.filter((task) => task.projectId === projectId), [tasks, projectId]);
  const visible = filterTasks(projectTasks, filters);
  const canManage = (task: Task) => Boolean(currentUser && (isAdmin || task.assigneeId === currentUser.id));
  const counts = {
    total: projectTasks.length,
    todo: projectTasks.filter((task) => task.status === 'todo').length,
    progress: projectTasks.filter((task) => task.status === 'in-progress').length,
    done: projectTasks.filter((task) => task.status === 'done').length,
  };

  if (!project || !currentUser) return <div className="card empty-state"><h2>پروژه پیدا نشد</h2><Link to="/" className="btn btn-primary">بازگشت به پروژه‌ها</Link></div>;
  const refresh = () => setTasks(getTasks());
  const save = (values: TaskValues) => {
    try {
      if (editing) { updateTask(editing.id, values); showToast('تسک ویرایش شد', 'success'); }
      else { addTask(project.id, values); showToast('تسک جدید اضافه شد', 'success'); }
      setEditing(null); setCreating(false); refresh();
    } catch (error) { showToast(error instanceof Error ? error.message : 'ذخیره تسک انجام نشد', 'error'); }
  };
  const remove = (task: Task) => {
    if (!window.confirm('این تسک حذف شود؟')) return;
    deleteTask(task.id); refresh(); showToast('تسک حذف شد', 'info');
  };
  const changeStatus = (task: Task, status: Status) => {
    updateTaskStatus(task.id, status); refresh(); showToast('وضعیت تسک به‌روزرسانی شد', 'success');
  };

  return <>
    <div className="page-header"><div><Link to="/" className="back-link">← بازگشت به پروژه‌ها</Link><h1>{project.title}</h1><p className="muted">{project.description}</p></div>
      <button type="button" className="btn btn-primary" onClick={() => { setEditing(null); setCreating(!creating); }}>+ تسک جدید</button>
    </div>
    <div className="stats-grid">
      <div className="card stat-card"><span className="muted">کل تسک‌ها</span><strong>{counts.total.toLocaleString('fa-IR')}</strong></div>
      <div className="card stat-card"><span className="muted">برای انجام</span><strong>{counts.todo.toLocaleString('fa-IR')}</strong></div>
      <div className="card stat-card"><span className="muted">در حال انجام</span><strong>{counts.progress.toLocaleString('fa-IR')}</strong></div>
      <div className="card stat-card"><span className="muted">انجام‌شده</span><strong>{counts.done.toLocaleString('fa-IR')}</strong></div>
    </div>
    {(creating || editing) && <TaskForm key={editing?.id ?? 'new'} initialTask={editing ?? undefined} users={users} currentUser={currentUser} isAdmin={isAdmin} onSave={save} onCancel={() => { setCreating(false); setEditing(null); }} />}
    <TaskFilters filters={filters} onChange={setFilters} users={users} />
    <p className="muted">{visible.length.toLocaleString('fa-IR')} از {projectTasks.length.toLocaleString('fa-IR')} تسک نمایش داده می‌شود.</p>
    <div className="card table-wrap"><table className="table">
      <thead><tr><th scope="col">عنوان و توضیحات</th><th scope="col">اولویت</th><th scope="col">وضعیت</th><th scope="col">مسئول</th><th scope="col">مهلت</th><th scope="col">عملیات</th></tr></thead>
      <tbody>{visible.length === 0 ? <tr><td colSpan={6} className="muted empty-cell">تسکی مطابق این شرایط پیدا نشد.</td></tr> : visible.map((task) => <tr key={task.id}>
        <td><strong>{task.title}</strong>{task.description && <small className="task-description">{task.description}</small>}</td>
        <td><span className={'badge badge-' + task.priority}>{priorityLabels[task.priority]}</span></td>
        <td>{canManage(task) ? <select aria-label={'وضعیت ' + task.title} className="status-select" value={task.status} onChange={(event) => changeStatus(task, event.target.value as Status)}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select> : statusLabels[task.status]}</td>
        <td>{users.find((user) => user.id === task.assigneeId)?.name ?? 'بدون مسئول'}</td><td>{formatDateFa(task.dueDate)}</td>
        <td className="task-actions">{canManage(task) && <><button type="button" className="btn btn-ghost btn-sm" onClick={() => { setCreating(false); setEditing(task); }}>ویرایش</button><button type="button" className="btn btn-danger btn-sm" onClick={() => remove(task)}>حذف</button></>}</td>
      </tr>)}</tbody>
    </table></div>
  </>;
}
