import { useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { addUser, deleteUser, getUsers } from '../services/userService';
import type { Role } from '../types';
import { roleLabels } from '../utils/labels';

export default function UsersPage() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const isAdmin = currentUser?.role === 'admin';

  const [users, setUsers] = useState(getUsers);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('member');
  const [error, setError] = useState<string | null>(null);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const result = addUser({ name, username, password, role });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setUsers(getUsers());
    setName('');
    setUsername('');
    setPassword('');
    setRole('member');
    setError(null);
    showToast(`«${result.user.name}» به تیم اضافه شد`, 'success');
  };

  const handleDelete = (id: string, userName: string) => {
    if (!window.confirm(`«${userName}» از تیم حذف شود؟ وظایف او بدون مسئول می‌شوند.`)) return;
    deleteUser(id);
    setUsers(getUsers());
    showToast(`«${userName}» حذف شد`, 'info');
  };

  return (
    <>
      <div className="page-header">
        <h1>اعضای تیم</h1>
        <span className="muted">{users.length.toLocaleString('fa-IR')} عضو</span>
      </div>

      {isAdmin ? (
        <form className="card form-grid" onSubmit={handleAdd}>
          <h2 className="form-title">افزودن عضو جدید</h2>

          {error && (
            <p className="alert alert-error form-full" role="alert">
              {error}
            </p>
          )}

          <div className="field">
            <label htmlFor="u-name">نام</label>
            <input id="u-name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="field">
            <label htmlFor="u-username">نام کاربری</label>
            <input
              id="u-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="u-password">رمز عبور</label>
            <input
              id="u-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="u-role">نقش</label>
            <select id="u-role" value={role} onChange={(e) => setRole(e.target.value as Role)}>
              <option value="member">{roleLabels.member}</option>
              <option value="admin">{roleLabels.admin}</option>
            </select>
          </div>

          <div className="form-full">
            <button type="submit" className="btn btn-primary">
              افزودن عضو
            </button>
          </div>
        </form>
      ) : (
        <p className="alert alert-info">فقط مدیر تیم می‌تواند عضو جدید اضافه یا حذف کند.</p>
      )}

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>نام</th>
              <th>نام کاربری</th>
              <th>نقش</th>
              {isAdmin && <th aria-label="عملیات" />}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  {user.name}
                  {user.id === currentUser?.id && <span className="badge badge-you">شما</span>}
                </td>
                <td dir="ltr" className="cell-start">
                  {user.username}
                </td>
                <td>
                  <span className={`badge badge-${user.role}`}>{roleLabels[user.role]}</span>
                </td>
                {isAdmin && (
                  <td className="cell-actions">
                    {user.id !== currentUser?.id && (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(user.id, user.name)}
                      >
                        حذف
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
