import React from 'react';

export default function PostForm({ draft, types, disabled, onChange, onSubmit, onCancel }) {
  const typeId = types.some(type => type.id === draft.type_id) ? draft.type_id : (types[0]?.id ?? 0);

  function submit(event) {
    event.preventDefault();
    onSubmit({ title: draft.title, text: draft.text, type_id: typeId });
  }

  return (
    <form className="card post-form" onSubmit={submit}>
      <h2>{draft.id ? 'Редактировать тему' : 'Создать тему'}</h2>
      <label>
        Раздел
        <select value={typeId} onChange={event => onChange({ ...draft, type_id: Number(event.target.value) })}>
          {!types.length && <option value={0}>Нет разделов</option>}
          {types.map(type => <option key={type.id} value={type.id}>{type.name}</option>)}
        </select>
      </label>
      <label>
        Заголовок
        <input required maxLength={200} value={draft.title} onChange={event => onChange({ ...draft, title: event.target.value })} />
      </label>
      <label>
        Текст
        <textarea required rows="4" value={draft.text} onChange={event => onChange({ ...draft, text: event.target.value })} />
      </label>
      <div className="actions">
        <button className="primary" type="submit" disabled={disabled}>Сохранить</button>
        <button type="button" onClick={onCancel}>Отмена</button>
      </div>
    </form>
  );
}
