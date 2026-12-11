import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import UserCard from '../components/UserCard.jsx';
import { ErrorMessage, Loading } from '../components/Status.jsx';
import useFetch from '../hooks/useFetch.js';
import { getUsers } from '../services/api.js';
import filterUsers from '../utils/filterUsers.js';

export default function MainPage() {
  const { data: users, loading, error } = useFetch(getUsers, []);
  const [query, setQuery] = useState('');
  const visible = useMemo(() => filterUsers(users ?? [], query), [users, query]);

  return (
    <>
      <h1>Users</h1>
      <SearchBar value={query} onChange={setQuery} />
      {loading && <Loading text="Loading users…" />}
      {error && <ErrorMessage message={error} />}
      {users && (
        <>
          <p className="muted count">{visible.length} of {users.length} users</p>
          {visible.length === 0 ? (
            <p className="status">No users match "{query}".</p>
          ) : (
            <ul className="list">
              {visible.map((u) => <UserCard key={u.id} user={u} />)}
            </ul>
          )}
        </>
      )}
    </>
  );
}
