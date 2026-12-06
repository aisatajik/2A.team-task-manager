import { useState, type FormEvent } from 'react';
import type { Project } from '../types';

interface ProjectFormProps {
  initialProject?: Project;
  onSave: (values: { title: string; description: string }) => void;
  onCancel: () => void;
}

export default function ProjectForm({ initialProject, onSave, onCancel }: ProjectFormProps) {
  const [title, setTitle] = useState(initialProject?.title ?? '');
  const [description, setDescription] = useState(initialProject?.description ?? '');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave({ title, description });
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h2 className="form-title">{initialProject ? 'ویرایش پروژه' : 'ساخت پروژه جدید'}</h2>
      <div className="field form-full">
        <label htmlFor="project-title">عنوان پروژه</label>
        <input id="project-title" value={title} onChange={(event) => setTitle(event.target.value)} minLength={2} maxLength={80} required autoFocus />
      </div>
      <div className="field form-full">
        <label htmlFor="project-description">توضیحات</label>
        <textarea id="project-description" rows={3} value={description} onChange={(event) => setDescription(event.target.value)} maxLength={500} />
      </div>
      <div className="form-full" style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-primary" type="submit">{initialProject ? 'ذخیره تغییرات' : 'ایجاد پروژه'}</button>
        <button className="btn btn-ghost" type="button" onClick={onCancel}>انصراف</button>
      </div>
    </form>
  );
}
