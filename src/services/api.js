const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function get(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export const getUsers = () => get('/users');
export const getUser = (id) => get(`/users/${id}`);
export const getUserPosts = (id) => get(`/users/${id}/posts`);
