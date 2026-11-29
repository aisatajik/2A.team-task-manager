// ساخت شناسه‌ی یکتا. crypto.randomUUID فقط در localhost/https کار می‌کند،
// پس یک راه جایگزین هم داریم.
export function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
