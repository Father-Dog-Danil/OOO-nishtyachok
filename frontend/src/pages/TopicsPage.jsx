import React from 'react';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';

export default function TopicsPage({ forum, userId, categoryId, onCategoryChange, draft, onDraftChange, saving, onSave }) {
  const { users, types, posts, comments, reactions } = forum;
  const visiblePosts = posts.filter(post => !categoryId || post.type_id === categoryId);
  const userNames = new Map(users.map(user => [user.id, user.name]));

  function newPost() {
    onDraftChange({ title: '', text: '', type_id: categoryId || types[0].id });
  }

  async function submitPost(values) {
    const path = draft.id ? `/posts/${draft.id}` : '/posts';
    const data = { ...values, user_id: draft.user_id ?? userId };
    if (await onSave(path, draft.id ? 'PUT' : 'POST', data)) onDraftChange(null);
  }

  async function deletePost(post) {
    if (await onSave(`/posts/${post.id}`, 'DELETE') && draft?.id === post.id) onDraftChange(null);
  }

  return (
    <div className="layout">
      <aside aria-label="Фильтр тем">
        <h2>Разделы</h2>
        <button aria-pressed={categoryId === 0} onClick={() => onCategoryChange(0)}>Все темы</button>
        {types.map(type => (
          <button key={type.id} aria-pressed={categoryId === type.id} onClick={() => onCategoryChange(type.id)}>
            {type.name}
          </button>
        ))}
      </aside>
      <section className="feed">
        <div className="section-title">
          <h1>{types.find(type => type.id === categoryId)?.name ?? 'Все темы'}</h1>
          <button className="primary" disabled={saving || !userId || !types.length} onClick={newPost}>Новая тема</button>
        </div>
        {draft && (
          <PostForm
            draft={draft}
            types={types}
            disabled={saving || !userId || !types.length}
            onChange={onDraftChange}
            onSubmit={submitPost}
            onCancel={() => onDraftChange(null)}
          />
        )}
        {visiblePosts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            comments={comments.filter(comment => comment.post_id === post.id)}
            reactions={reactions.filter(reaction => reaction.post_id === post.id)}
            userNames={userNames}
            userId={userId}
            saving={saving}
            onEdit={() => onDraftChange(post)}
            onDelete={() => deletePost(post)}
            onSave={onSave}
          />
        ))}
        {!visiblePosts.length && <div className="card empty">Тем пока нет</div>}
      </section>
    </div>
  );
}
