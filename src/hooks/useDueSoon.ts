import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { Task } from '../types';
import { KEYS, getItem } from '../services/storage';
import { getDueSoon, type DueSoonItem } from '../utils/dueSoon';

const REFRESH_MS = 15000;

// لیست تسک‌های نزدیک به مهلت برای یک کاربر.
// با عوض شدن صفحه، هر ۱۵ ثانیه و تغییر localStorage در تب دیگر دوباره محاسبه می‌شود.
export function useDueSoon(userId: string | undefined): DueSoonItem[] {
  const { pathname } = useLocation();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const refresh = () => setTick((t) => t + 1);
    const timer = window.setInterval(refresh, REFRESH_MS);
    window.addEventListener('storage', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return useMemo(() => {
    if (!userId) return [];
    return getDueSoon(getItem<Task[]>(KEYS.tasks, []), userId);
    // pathname و tick فقط برای محاسبه‌ی دوباره هستند
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, pathname, tick]);
}
