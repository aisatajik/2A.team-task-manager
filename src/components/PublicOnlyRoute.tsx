import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// صفحه‌های ورود و ثبت‌نام: اگر کاربر وارد شده باشد به صفحه‌ی اصلی می‌رود
export default function PublicOnlyRoute() {
  const { currentUser } = useAuth();
  return currentUser ? <Navigate to="/" replace /> : <Outlet />;
}
