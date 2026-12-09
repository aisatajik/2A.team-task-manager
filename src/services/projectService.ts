import type { Project, Task } from '../types';
import { KEYS, getItem, setItem } from './storage';
import { generateId } from '../utils/id';
import { todayISO } from '../utils/dates';

export interface ProjectInput {
  title: string;
  description: string;
}

export function getProjects(): Project[] {
  return getItem<Project[]>(KEYS.projects, []);
}

export function addProject(input: ProjectInput): Project {
  const title = input.title.trim();
  if (title.length < 2) throw new Error('عنوان پروژه باید حداقل ۲ حرف باشد');
  const project: Project = {
    id: generateId(),
    title,
    description: input.description.trim(),
    createdAt: todayISO(),
  };
  setItem(KEYS.projects, [...getProjects(), project]);
  return project;
}

export function updateProject(id: string, input: ProjectInput): Project {
  const title = input.title.trim();
  if (title.length < 2) throw new Error('عنوان پروژه باید حداقل ۲ حرف باشد');
  const projects = getProjects();
  const current = projects.find((project) => project.id === id);
  if (!current) throw new Error('پروژه پیدا نشد');
  const updated = { ...current, title, description: input.description.trim() };
  setItem(KEYS.projects, projects.map((project) => project.id === id ? updated : project));
  return updated;
}

export function deleteProject(id: string): void {
  setItem(KEYS.projects, getProjects().filter((project) => project.id !== id));
  const tasks = getItem<Task[]>(KEYS.tasks, []);
  setItem(KEYS.tasks, tasks.filter((task) => task.projectId !== id));
}
