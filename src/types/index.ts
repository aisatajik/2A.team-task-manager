export type Role = 'admin' | 'member';
export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface User {
  id: string;
  name: string;
  username: string;
  password: string;
  role: Role;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: string;
  assigneeId: string;
}
