import type { Priority, Status, Task } from '../types';
import { KEYS, getItem, setItem } from './storage';
import { generateId } from '../utils/id';

export interface TaskInput {
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: string;
  assigneeId: string;
}

export function getTasks(): Task[] {
  return getItem<Task[]>(KEYS.tasks, []);
}

export function addTask(projectId: string, input: TaskInput): Task {
  const title = input.title.trim();
  if (title.length < 2) throw new Error('عنوان تسک باید حداقل ۲ حرف باشد');
  if (!input.dueDate) throw new Error('تاریخ سررسید را وارد کنید');
  const task: Task = { id: generateId(), projectId, ...input, title, description: input.description.trim() };
  setItem(KEYS.tasks, [...getTasks(), task]);
  return task;
}

export function updateTask(id: string, input: TaskInput): Task {
  const title = input.title.trim();
  if (title.length < 2) throw new Error('عنوان تسک باید حداقل ۲ حرف باشد');
  if (!input.dueDate) throw new Error('تاریخ سررسید را وارد کنید');
  const tasks = getTasks();
  const current = tasks.find((task) => task.id === id);
  if (!current) throw new Error('تسک پیدا نشد');
  const updated = { ...current, ...input, title, description: input.description.trim() };
  setItem(KEYS.tasks, tasks.map((task) => task.id === id ? updated : task));
  return updated;
}

export function deleteTask(id: string): void {
  setItem(KEYS.tasks, getTasks().filter((task) => task.id !== id));
}

export function updateTaskStatus(id: string, status: Status): Task | null {
  const tasks = getTasks();
  const current = tasks.find((task) => task.id === id);
  if (!current) return null;
  const updated = { ...current, status };
  setItem(KEYS.tasks, tasks.map((task) => task.id === id ? updated : task));
  return updated;
}
