import type { Task } from '../types';
import { daysUntil } from './dates';

// تسک‌هایی که تا این تعداد روز دیگر مهلت دارند (یا مهلتشان گذشته) یادآوری می‌شوند
export const REMINDER_DAYS = 2;

export interface DueSoonItem {
  task: Task;
  daysLeft: number; // منفی = عقب‌افتاده، ۰ = امروز
}

// تسک‌های انجام‌نشده‌ی یک کاربر که نزدیک مهلت یا عقب‌افتاده‌اند (مرتب بر اساس فوریت)
export function getDueSoon(tasks: Task[], userId: string): DueSoonItem[] {
  const result: DueSoonItem[] = [];

  for (const task of tasks) {
    if (task.assigneeId !== userId || task.status === 'done') continue;
    const daysLeft = daysUntil(task.dueDate);
    if (daysLeft === null || daysLeft > REMINDER_DAYS) continue;
    result.push({ task, daysLeft });
  }

  return result.sort((a, b) => a.daysLeft - b.daysLeft);
}

export function describeDueSoon({ task, daysLeft }: DueSoonItem): string {
  if (daysLeft < 0) return `مهلت «${task.title}» ${Math.abs(daysLeft).toLocaleString('fa-IR')} روز پیش تمام شده است`;
  if (daysLeft === 0) return `مهلت «${task.title}» امروز است`;
  if (daysLeft === 1) return `مهلت «${task.title}» فردا تمام می‌شود`;
  return `«${task.title}» ${daysLeft.toLocaleString('fa-IR')} روز دیگر مهلت دارد`;
}
