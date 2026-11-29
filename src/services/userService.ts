import type { Role, Task, User } from '../types';
import { KEYS, getItem, setItem } from './storage';
import { generateId } from '../utils/id';

export interface NewUserInput {
  name: string;
  username: string;
  password: string;
  role: Role;
}

export type AddUserResult = { ok: true; user: User } | { ok: false; error: string };

export function getUsers(): User[] {
  return getItem<User[]>(KEYS.users, []);
}

// افزودن کاربر جدید (هم برای ثبت‌نام و هم برای افزودن عضو توسط مدیر)
export function addUser(input: NewUserInput): AddUserResult {
  const name = input.name.trim();
  const username = input.username.trim().toLowerCase();

  if (name.length < 2) return { ok: false, error: 'نام باید حداقل ۲ حرف باشد' };
  if (username.length < 3) return { ok: false, error: 'نام کاربری باید حداقل ۳ حرف باشد' };
  if (/\s/.test(username)) return { ok: false, error: 'نام کاربری نباید فاصله داشته باشد' };
  if (input.password.length < 4) return { ok: false, error: 'رمز عبور باید حداقل ۴ کاراکتر باشد' };

  const users = getUsers();
  if (users.some((u) => u.username === username)) {
    return { ok: false, error: 'این نام کاربری قبلاً ثبت شده است' };
  }

  const user: User = {
    id: generateId(),
    name,
    username,
    password: input.password,
    role: input.role,
  };
  setItem(KEYS.users, [...users, user]);
  return { ok: true, user };
}

// حذف کاربر؛ تسک‌های او بدون مسئول می‌شوند (assigneeId = '')
export function deleteUser(userId: string): void {
  setItem(
    KEYS.users,
    getUsers().filter((u) => u.id !== userId),
  );

  const tasks = getItem<Task[]>(KEYS.tasks, []);
  if (tasks.some((t) => t.assigneeId === userId)) {
    setItem(
      KEYS.tasks,
      tasks.map((t) => (t.assigneeId === userId ? { ...t, assigneeId: '' } : t)),
    );
  }
}
