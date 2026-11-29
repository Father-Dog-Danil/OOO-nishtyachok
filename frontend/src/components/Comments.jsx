import React, { useState } from 'react';

function CommentForm({ comment, saving, onSubmit, onCancel }) {
  const [text, setText] = useState(comment?.text ?? '');

  async function submit(event) {
    event.preventDefault();
    if (await onSubmit(text)) setText('');
  }

  return (
    <form className="comment-form" onSubmit={submit}>
      <input
        aria-label={comment ? 'Текст комментария' : 'Комментарий'}
        placeholder="Написать комментарий"
        value={text}
        onChange={event => setText(event.target.value)}
        disabled={saving}
        required
      />
      <button className="primary" disabled={saving || !text.trim()}>{comment ? 'Сохранить' : 'Отправить'}</button>
      {comment && <button type="button" onClick={onCancel} disabled={saving}>Отмена</button>}
    </form>
  );
}

export default function Comments({ postId, items, userNames, userId, saving, onSave }) {
  const [editingId, setEditingId] = useState(null);
  const editing = items.find(comment => comment.id === editingId);

  async function update(text) {
    const data = { post_id: postId, user_id: editing.user_id, text };
    if (await onSave(`/comments/${editing.id}`, 'PUT', data)) {
      setEditingId(null);
      return true;
    }
    return false;
  }

  return (
    <div className="comments">
      {items.map(comment => (
        <div className="comment" key={comment.id}>
          <div>
            <strong>{userNames.get(comment.user_id) ?? 'Пользователь'}</strong>
            <p>{comment.text}</p>
          </div>
          <div className="comment-actions">
            <button aria-label="Изменить комментарий" onClick={() => setEditingId(comment.id)} disabled={saving}>Изм.</button>
            <button aria-label="Удалить комментарий" onClick={() => onSave(`/comments/${comment.id}`, 'DELETE')} disabled={saving}>×</button>
          </div>
        </div>
      ))}
      {editing && (
        <CommentForm key={editing.id} comment={editing} saving={saving} onSubmit={update} onCancel={() => setEditingId(null)} />
      )}
      <CommentForm
        saving={saving || !userId}
        onSubmit={text => onSave('/comments', 'POST', { post_id: postId, user_id: userId, text })}
      />
    </div>
  );
}
