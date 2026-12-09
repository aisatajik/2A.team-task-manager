import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useDueSoon } from '../hooks/useDueSoon';
import { todayISO } from '../utils/dates';
import { describeDueSoon } from '../utils/dueSoon';

const MAX_INDIVIDUAL_TOASTS = 3;

function readSeen(key: string): Set<string> {
  try {
    return new Set<string>(JSON.parse(sessionStorage.getItem(key) ?? '[]'));
  } catch {
    return new Set<string>();
  }
}

function writeSeen(key: string, seen: Set<string>): void {
  try {
    sessionStorage.setItem(key, JSON.stringify([...seen]));
  } catch {
    // اگر sessionStorage در دسترس نبود، فقط ممکن است پیام تکراری نشان داده شود
  }
}

// کامپوننت نامرئی: برای تسک‌های نزدیک به مهلت پیام toast نشان می‌دهد.
// هر تسک در هر روز فقط یک بار در هر نشست مرورگر یادآوری می‌شود.
export default function DueReminders() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const dueSoon = useDueSoon(currentUser?.id);

  useEffect(() => {
    if (!currentUser) return;

    const key = `due-notified:${currentUser.id}`;
    const today = todayISO();
    const seen = readSeen(key);

    const fresh = dueSoon.filter((item) => !seen.has(`${item.task.id}:${item.task.dueDate}:${today}`));
    if (fresh.length === 0) return;

    fresh.forEach((item) => seen.add(`${item.task.id}:${item.task.dueDate}:${today}`));
    writeSeen(key, seen);

    if (fresh.length > MAX_INDIVIDUAL_TOASTS) {
      const overdue = fresh.filter((item) => item.daysLeft < 0).length;
      showToast(
        `${fresh.length.toLocaleString('fa-IR')} وظیفه‌ی شما نزدیک به مهلت یا عقب‌افتاده است` +
          (overdue > 0 ? ` (${overdue.toLocaleString('fa-IR')} مورد گذشته از مهلت)` : ''),
        overdue > 0 ? 'error' : 'warning',
        10000,
      );
      return;
    }

    fresh.forEach((item) => {
      showToast(describeDueSoon(item), item.daysLeft < 0 ? 'error' : 'warning', 9000);
    });
  }, [dueSoon, currentUser, showToast]);

  return null;
}
