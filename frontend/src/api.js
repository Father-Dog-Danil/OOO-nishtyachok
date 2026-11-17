import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  timeout: 10000,
});

export async function request(url, method = 'GET', data, signal) {
  try {
    const response = await api.request({ url, method, data, signal });
    return response.status === 204 ? null : response.data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    if (error.response) {
      throw new Error(error.response.data?.error || 'Сервер не смог обработать запрос.');
    }
    throw new Error('Не удалось получить ответ от сервера.');
  }
}

export async function fetchForum(signal) {
  const collections = await Promise.all(
    ['/users', '/post-types', '/posts', '/comments', '/reactions'].map(
      path => request(path, 'GET', undefined, signal)
    )
  );
  if (!collections.every(Array.isArray)) throw new Error('Сервер вернул данные в неожиданном формате.');
  const [users, types, posts, comments, reactions] = collections;
  return { users, types, posts, comments, reactions };
}
