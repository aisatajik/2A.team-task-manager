import type { Priority, Status, User } from '../types';
import { priorityLabels, statusLabels } from '../utils/labels';
import { emptyFilters, hasActiveFilters, type TaskFilterState } from '../utils/taskFilters';

interface TaskFiltersProps {
  filters: TaskFilterState;
  onChange: (next: TaskFilterState) => void;
  users: User[];
}

// نوار جستجو و فیلتر تسک‌ها. state را صفحه نگه می‌دارد:
//   const [filters, setFilters] = useState(emptyFilters);
//   const visible = filterTasks(tasks, filters);
//   <TaskFilters filters={filters} onChange={setFilters} users={getUsers()} />
export default function TaskFilters({ filters, onChange, users }: TaskFiltersProps) {
  const update = <K extends keyof TaskFilterState>(key: K, value: TaskFilterState[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <section className="filters card" aria-label="جستجو و فیلتر تسک‌ها">
      <div className="field filters-search">
        <label htmlFor="f-search">جستجو در عنوان</label>
        <input
          id="f-search"
          type="search"
          placeholder="عنوان تسک را بنویسید..."
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="f-status">وضعیت</label>
        <select
          id="f-status"
          value={filters.status}
          onChange={(e) => update('status', e.target.value as Status | 'all')}
        >
          <option value="all">همه</option>
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="f-priority">اولویت</label>
        <select
          id="f-priority"
          value={filters.priority}
          onChange={(e) => update('priority', e.target.value as Priority | 'all')}
        >
          <option value="all">همه</option>
          {Object.entries(priorityLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="f-assignee">عضو مسئول</label>
        <select
          id="f-assignee"
          value={filters.assigneeId}
          onChange={(e) => update('assigneeId', e.target.value)}
        >
          <option value="all">همه</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="f-from">سررسید از</label>
        <input
          id="f-from"
          type="date"
          value={filters.dueFrom}
          onChange={(e) => update('dueFrom', e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="f-to">سررسید تا</label>
        <input
          id="f-to"
          type="date"
          value={filters.dueTo}
          onChange={(e) => update('dueTo', e.target.value)}
        />
      </div>

      <div className="field filters-reset">
        <button
          type="button"
          className="btn btn-ghost"
          disabled={!hasActiveFilters(filters)}
          onClick={() => onChange(emptyFilters)}
        >
          پاک کردن فیلترها
        </button>
      </div>
    </section>
  );
}
