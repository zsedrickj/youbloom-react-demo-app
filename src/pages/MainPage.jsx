import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import UserCard from '../components/UserCard.jsx';
import { ErrorMessage, Loading } from '../components/Status.jsx';
import useFetch from '../hooks/useFetch.js';
import { getUsers } from '../services/api.js';
import filterUsers from '../utils/filterUsers.js';
import { groupByLetter } from '../utils/person.js';

export default function MainPage() {
  const { data: users, loading, error } = useFetch(getUsers, []);
  const [query, setQuery] = useState('');
  const groups = useMemo(() => groupByLetter(filterUsers(users ?? [], query)), [users, query]);
  const shown = groups.reduce((n, [, list]) => n + list.length, 0);

  return (
    <>
      <div className="page-head">
        <h1>People</h1>
        {users && <p className="count">{shown} of {users.length}</p>}
      </div>
      <SearchBar value={query} onChange={setQuery} />
      {loading && <Loading text="Loading users…" />}
      {error && <ErrorMessage message={error} />}
      {users && shown === 0 && (
        <p className="status">No one matches "{query}". Try a name, email or company.</p>
      )}
      {groups.map(([letter, list]) => (
        <section key={letter} className="group" aria-label={`Names starting with ${letter}`}>
          <h2 className="letter" aria-hidden="true">{letter}</h2>
          <ul className="list">
            {list.map((u) => <UserCard key={u.id} user={u} />)}
          </ul>
        </section>
      ))}
    </>
  );
}
