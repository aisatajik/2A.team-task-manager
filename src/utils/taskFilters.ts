import type { Priority, Status, Task } from '../types';

// وضعیت فیلترها. مقدار 'all' یعنی «بدون فیلتر».
export interface TaskFilterState {
  search: string;
  status: Status | 'all';
  priority: Priority | 'all';
  assigneeId: string | 'all';
  dueFrom: string; // YYYY-MM-DD یا رشته‌ی خالی
  dueTo: string; // YYYY-MM-DD یا رشته‌ی خالی
}

export const emptyFilters: TaskFilterState = {
  search: '',
  status: 'all',
  priority: 'all',
  assigneeId: 'all',
  dueFrom: '',
  dueTo: '',
};

export function hasActiveFilters(filters: TaskFilterState): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.assigneeId !== 'all' ||
    filters.dueFrom !== '' ||
    filters.dueTo !== ''
  );
}

// جستجو بر اساس عنوان + فیلتر وضعیت، اولویت، مسئول و بازه‌ی سررسید.
// همه‌ی شرط‌ها با هم (AND) اعمال می‌شوند.
export function filterTasks(tasks: Task[], filters: TaskFilterState): Task[] {
  const query = filters.search.trim().toLowerCase();

  return tasks.filter((task) => {
    if (query && !task.title.toLowerCase().includes(query)) return false;
    if (filters.status !== 'all' && task.status !== filters.status) return false;
    if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
    if (filters.assigneeId !== 'all' && task.assigneeId !== filters.assigneeId) return false;

    // مقایسه‌ی رشته‌ای برای فرمت YYYY-MM-DD درست کار می‌کند
    if (filters.dueFrom && (!task.dueDate || task.dueDate < filters.dueFrom)) return false;
    if (filters.dueTo && (!task.dueDate || task.dueDate > filters.dueTo)) return false;

    return true;
  });
}
