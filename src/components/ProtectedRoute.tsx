import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// فقط کاربر واردشده اجازه‌ی دیدن صفحه‌های داخل این Route را دارد.
// بقیه به صفحه‌ی ورود می‌روند و بعد از ورود به همین صفحه برمی‌گردند.
export default function ProtectedRoute() {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
