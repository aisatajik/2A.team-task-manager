import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUsers } from '../services/userService';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const isFirstUser = getUsers().length === 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError('رمز عبور و تکرار آن یکسان نیستند');
      return;
    }
    const result = register(name, username, password);
    if (result) {
      setError(result);
      return;
    }
    navigate('/', { replace: true });
  };

  return (
    <div className="auth-page">
      <form className="auth-card card" onSubmit={handleSubmit}>
        <h1>ثبت‌نام</h1>
        <p className="muted">
          {isFirstUser
            ? 'شما اولین کاربر هستید و به‌عنوان «مدیر» ثبت می‌شوید.'
            : 'حساب جدید به‌عنوان «عضو عادی» ساخته می‌شود.'}
        </p>

        {error && (
          <p className="alert alert-error" role="alert">
            {error}
          </p>
        )}

        <div className="field">
          <label htmlFor="name">نام و نام خانوادگی</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />
        </div>

        <div className="field">
          <label htmlFor="username">نام کاربری</label>
          <input
            id="username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">رمز عبور</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="confirm">تکرار رمز عبور</label>
          <input
            id="confirm"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          ساخت حساب
        </button>

        <p className="auth-switch">
          حساب دارید؟ <Link to="/login">ورود</Link>
        </p>
      </form>
    </div>
  );
}
