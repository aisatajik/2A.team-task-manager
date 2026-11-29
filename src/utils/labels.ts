import type { Priority, Role, Status } from '../types';

export const roleLabels: Record<Role, string> = {
  admin: 'مدیر',
  member: 'عضو عادی',
};

export const priorityLabels: Record<Priority, string> = {
  low: 'کم',
  medium: 'متوسط',
  high: 'زیاد',
};

export const statusLabels: Record<Status, string> = {
  todo: 'To-Do',
  'in-progress': 'در حال انجام',
  done: 'انجام شده',
};
