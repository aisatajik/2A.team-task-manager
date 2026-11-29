// داده‌ی آزمایشی فقط برای تست جستجو، فیلتر و یادآوری تا وقتی صفحه‌های
// پروژه و تسک آماده شوند. بعد از ادغام کار هم‌گروهی می‌شود این فایل را حذف کرد.
import type { Project, Task, User } from '../types';
import { KEYS, getItem, setItem } from '../services/storage';
import { addDaysISO, todayISO } from './dates';
import { generateId } from './id';

export function seedDemoData(currentUser: User, users: User[]): string {
  const project: Project = {
    id: generateId(),
    title: 'پروژه‌ی آزمایشی',
    description: 'برای تست فیلتر و یادآوری مهلت',
    createdAt: todayISO(),
  };

  const other = users.find((u) => u.id !== currentUser.id) ?? currentUser;
  const make = (
    title: string,
    priority: Task['priority'],
    status: Task['status'],
    dueInDays: number,
    assignee: User,
  ): Task => ({
    id: generateId(),
    projectId: project.id,
    title,
    description: '',
    priority,
    status,
    dueDate: addDaysISO(dueInDays),
    assigneeId: assignee.id,
  });

  const tasks: Task[] = [
    make('طراحی صفحه‌ی ورود', 'high', 'in-progress', -1, currentUser),
    make('نوشتن مستندات', 'low', 'todo', 0, currentUser),
    make('تست نهایی برنامه', 'medium', 'todo', 2, currentUser),
    make('ساخت فرم پروژه', 'high', 'todo', 7, other),
    make('رفع باگ‌های فیلتر', 'medium', 'done', -3, other),
  ];

  setItem(KEYS.projects, [...getItem<Project[]>(KEYS.projects, []), project]);
  setItem(KEYS.tasks, [...getItem<Task[]>(KEYS.tasks, []), ...tasks]);
  return project.id;
}
