import React from 'react';
import Comments from './Comments';

export default function PostCard({ post, comments, reactions, userNames, userId, saving, onEdit, onDelete, onSave }) {
  const liked = reactions.find(reaction => reaction.user_id === userId);

  function toggleLike() {
    if (liked) {
      return onSave(`/reactions/${liked.id}`, 'DELETE');
    }
    return onSave('/reactions', 'POST', { post_id: post.id, user_id: userId, type: 'like' });
  }

  return (
    <article className="card post">
      <div className="post-meta">
        <div><strong>{post.author}</strong><small>{post.category}</small></div>
        <div className="post-actions">
          <button onClick={onEdit} disabled={saving}>Изменить</button>
          <button onClick={onDelete} disabled={saving}>Удалить</button>
        </div>
      </div>
      <h2>{post.title}</h2>
      <p className="post-text">{post.text}</p>
      <div className="actions">
        <button className={liked ? 'liked' : undefined} aria-pressed={Boolean(liked)} onClick={toggleLike} disabled={saving || !userId}>
          Лайк ({reactions.length})
        </button>
        <span>Комментарии ({comments.length})</span>
      </div>
      <Comments
        postId={post.id}
        items={comments}
        userNames={userNames}
        userId={userId}
        saving={saving}
        onSave={onSave}
      />
    </article>
  );
}
