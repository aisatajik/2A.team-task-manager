import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import DueReminders from './DueReminders';

// قالب مشترک همه‌ی صفحه‌های بعد از ورود: نوار بالا + محتوای صفحه + یادآور مهلت‌ها
export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Outlet />
      </main>
      <DueReminders />
    </>
  );
}
