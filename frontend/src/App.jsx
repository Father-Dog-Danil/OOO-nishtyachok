import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { fetchForum, request } from './api';
import ForumHeader from './components/ForumHeader';
import TopicsPage from './pages/TopicsPage';
import DirectoriesPage from './pages/DirectoriesPage';

export default function App() {
  const [forum, setForum] = useState(null);
  const [selectedUser, setSelectedUser] = useState(0);
  const [categoryId, setCategoryId] = useState(0);
  const [postDraft, setPostDraft] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const saveInProgress = useRef(false);

  const refresh = useCallback(async (signal) => {
    const data = await fetchForum(signal);
    setForum(data);
    setSelectedUser(current => data.users.some(user => user.id === current) ? current : (data.users[0]?.id ?? 0));
    setCategoryId(current => data.types.some(type => type.id === current) ? current : 0);
  }, []);

  const load = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      await refresh(signal);
    } catch (failure) {
      if (!signal?.aborted) setError(failure.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [refresh]);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  async function save(path, method, data) {
    if (saveInProgress.current) return false;
    saveInProgress.current = true;
    setSaving(true);
    setError('');
    try {
      await request(path, method, data);
      try {
        await refresh();
      } catch {
        setForum(null);
        setError('Изменение сохранено. Не удалось обновить данные форума.');
      }
      return true;
    } catch (failure) {
      setError(failure.message);
      return false;
    } finally {
      saveInProgress.current = false;
      setSaving(false);
    }
  }

  return (
    <div className="app">
      <ForumHeader users={forum?.users ?? []} userId={selectedUser} onUserChange={setSelectedUser} />
      <main>
        {error && (
          <div className="error" role="alert">
            {error}
            {forum && <button onClick={() => setError('')}>Закрыть</button>}
          </div>
        )}
        {loading && <p role="status">Загрузка...</p>}
        {!loading && !forum && <button onClick={() => load()}>Повторить загрузку</button>}
        {forum && (
          <Routes>
            <Route path="/" element={
              <TopicsPage
                forum={forum}
                userId={selectedUser}
                categoryId={categoryId}
                onCategoryChange={setCategoryId}
                draft={postDraft}
                onDraftChange={setPostDraft}
                saving={saving}
                onSave={save}
              />
            } />
            <Route path="/manage" element={
              <DirectoriesPage users={forum.users} types={forum.types} saving={saving} onSave={save} />
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </main>
    </div>
  );
}
