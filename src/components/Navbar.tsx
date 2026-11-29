import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDueSoon } from '../hooks/useDueSoon';
import { roleLabels } from '../utils/labels';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const dueSoon = useDueSoon(currentUser?.id);
  const navigate = useNavigate();

  if (!currentUser) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          مدیریت وظایف تیمی
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>
            پروژه‌ها
          </NavLink>
          <NavLink to="/users">اعضای تیم</NavLink>
        </nav>

        <div className="navbar-user">
          {dueSoon.length > 0 && (
            <span
              className="due-badge"
              title="وظایف نزدیک به مهلت یا عقب‌افتاده‌ی شما"
            >
              🔔 {dueSoon.length.toLocaleString('fa-IR')}
            </span>
          )}
          <div className="user-chip">
            <span className="avatar" aria-hidden="true">
              {currentUser.name.trim().charAt(0)}
            </span>
            <span className="user-meta">
              <strong>{currentUser.name}</strong>
              <small>{roleLabels[currentUser.role]}</small>
            </span>
          </div>
          <button type="button" className="btn btn-ghost" onClick={handleLogout}>
            خروج
          </button>
        </div>
      </div>
    </header>
  );
}
