import React, { useState } from 'react';

function NameForm({ item, saving, onSubmit, onCancel }) {
  const [name, setName] = useState(item?.name ?? '');

  async function submit(event) {
    event.preventDefault();
    if (await onSubmit({ name })) setName('');
  }

  return (
    <form className="comment-form" onSubmit={submit}>
      <input
        aria-label={item ? 'Изменить название' : 'Название'}
        placeholder="Новое название"
        value={name}
        onChange={event => setName(event.target.value)}
        maxLength={100}
        disabled={saving}
        required
      />
      <button className="primary" disabled={saving || !name.trim()}>{item ? 'Сохранить' : 'Добавить'}</button>
      {item && <button type="button" onClick={onCancel} disabled={saving}>Отмена</button>}
    </form>
  );
}

export default function Directory({ title, items, path, saving, onSave }) {
  const [editingId, setEditingId] = useState(null);
  const editing = items.find(item => item.id === editingId);

  async function update(data) {
    if (await onSave(`${path}/${editing.id}`, 'PUT', data)) {
      setEditingId(null);
      return true;
    }
    return false;
  }

  return (
    <section className="card" aria-label={title}>
      <h2>{title}</h2>
      {items.map(item => (
        <div className="manage-row" key={item.id}>
          <span>{item.name}</span>
          <div className="actions">
            <button onClick={() => setEditingId(item.id)} disabled={saving}>Изм.</button>
            <button onClick={() => onSave(`${path}/${item.id}`, 'DELETE')} disabled={saving}>Удалить</button>
          </div>
        </div>
      ))}
      {editing && <NameForm key={editing.id} item={editing} saving={saving} onSubmit={update} onCancel={() => setEditingId(null)} />}
      <NameForm saving={saving} onSubmit={data => onSave(path, 'POST', data)} />
    </section>
  );
}
