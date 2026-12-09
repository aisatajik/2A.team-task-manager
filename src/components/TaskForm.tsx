import { useState, type FormEvent } from 'react';
import type { Priority, Status, Task, User } from '../types';
import { priorityLabels, statusLabels } from '../utils/labels';
import { todayISO } from '../utils/dates';

interface TaskFormProps {
  initialTask?: Task;
  users: User[];
  currentUser: User;
  isAdmin: boolean;
  onSave: (values: { title: string; description: string; priority: Priority; status: Status; dueDate: string; assigneeId: string }) => void;
  onCancel: () => void;
}

export default function TaskForm({ initialTask, users, currentUser, isAdmin, onSave, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(initialTask?.title ?? '');
  const [description, setDescription] = useState(initialTask?.description ?? '');
  const [priority, setPriority] = useState<Priority>(initialTask?.priority ?? 'medium');
  const [status, setStatus] = useState<Status>(initialTask?.status ?? 'todo');
  const [dueDate, setDueDate] = useState(initialTask?.dueDate ?? todayISO());
  const [assigneeId, setAssigneeId] = useState(initialTask ? initialTask.assigneeId : currentUser.id);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave({ title, description, priority, status, dueDate, assigneeId: isAdmin ? assigneeId : currentUser.id });
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h2 className="form-title">{initialTask ? 'ویرایش تسک' : 'افزودن تسک جدید'}</h2>
      <div className="field form-full">
        <label htmlFor="task-title">عنوان تسک</label>
        <input id="task-title" value={title} onChange={(event) => setTitle(event.target.value)} minLength={2} maxLength={120} required autoFocus />
      </div>
      <div className="field form-full">
        <label htmlFor="task-description">توضیحات</label>
        <textarea id="task-description" rows={3} value={description} onChange={(event) => setDescription(event.target.value)} maxLength={1000} />
      </div>
      <div className="field">
        <label htmlFor="task-priority">اولویت</label>
        <select id="task-priority" value={priority} onChange={(event) => setPriority(event.target.value as Priority)}>
          {Object.entries(priorityLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="task-status">وضعیت</label>
        <select id="task-status" value={status} onChange={(event) => setStatus(event.target.value as Status)}>
          {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="task-due">تاریخ سررسید</label>
        <input id="task-due" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} required />
      </div>
      <div className="field">
        <label htmlFor="task-assignee">مسئول انجام</label>
        <select id="task-assignee" value={isAdmin ? assigneeId : currentUser.id} onChange={(event) => setAssigneeId(event.target.value)} disabled={!isAdmin}>
          {!isAdmin && <option value={currentUser.id}>{currentUser.name}</option>}
          {isAdmin && <option value="">بدون مسئول</option>}
          {isAdmin && users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
        </select>
      </div>
      <div className="form-full" style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-primary" type="submit">{initialTask ? 'ذخیره تغییرات' : 'ایجاد تسک'}</button>
        <button className="btn btn-ghost" type="button" onClick={onCancel}>انصراف</button>
      </div>
    </form>
  );
}
