import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUsers } from '../services/userService';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const noUsersYet = getUsers().length === 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = login(username, password);
    if (result) {
      setError(result);
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page">
      <form className="auth-card card" onSubmit={handleSubmit}>
        <h1>ورود به حساب</h1>
        <p className="muted">برای دیدن پروژه‌ها و وظایف وارد شوید.</p>

        {noUsersYet && (
          <p className="alert alert-info">هنوز کاربری ثبت نشده است. ابتدا ثبت‌نام کنید.</p>
        )}
        {error && (
          <p className="alert alert-error" role="alert">
            {error}
          </p>
        )}

        <div className="field">
          <label htmlFor="username">نام کاربری</label>
          <input
            id="username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoFocus
          />
        </div>

        <div className="field">
          <label htmlFor="password">رمز عبور</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          ورود
        </button>

        <p className="auth-switch">
          حساب ندارید؟ <Link to="/register">ثبت‌نام</Link>
        </p>
      </form>
    </div>
  );
}
