/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../types';
import { KEYS, getItem, setItem } from '../services/storage';
import { addUser, getUsers } from '../services/userService';

interface AuthContextType {
  currentUser: User | null;
  // اگر خطا داشت متن خطا، وگرنه null برمی‌گرداند
  register: (name: string, username: string, password: string) => string | null;
  login: (username: string, password: string) => string | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// کاربر ذخیره‌شده فقط وقتی معتبر است که هنوز در لیست کاربران وجود داشته باشد
function loadCurrentUser(): User | null {
  const saved = getItem<User | null>(KEYS.currentUser, null);
  if (!saved) return null;
  return getUsers().find((u) => u.id === saved.id) ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(loadCurrentUser);

  const startSession = (user: User) => {
    setItem(KEYS.currentUser, user);
    setCurrentUser(user);
  };

  const register = (name: string, username: string, password: string) => {
    // اولین کاربر سیستم مدیر می‌شود تا کسی بتواند اعضای دیگر را اضافه کند
    const role = getUsers().length === 0 ? 'admin' : 'member';
    const result = addUser({ name, username, password, role });
    if (!result.ok) return result.error;
    startSession(result.user);
    return null;
  };

  const login = (username: string, password: string) => {
    const normalized = username.trim().toLowerCase();
    const user = getUsers().find((u) => u.username === normalized && u.password === password);
    if (!user) return 'نام کاربری یا رمز عبور اشتباه است';
    startSession(user);
    return null;
  };

  const logout = () => {
    localStorage.removeItem(KEYS.currentUser);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
