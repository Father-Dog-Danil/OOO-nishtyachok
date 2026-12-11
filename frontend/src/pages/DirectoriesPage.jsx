import React from 'react';
import Directory from '../components/Directory';

export default function DirectoriesPage({ users, types, saving, onSave }) {
  return (
    <section className="manage">
      <h1>Справочники</h1>
      <div className="manage-grid">
        <Directory title="Пользователи" items={users} path="/users" saving={saving} onSave={onSave} />
        <Directory title="Разделы" items={types} path="/post-types" saving={saving} onSave={onSave} />
      </div>
    </section>
  );
}
