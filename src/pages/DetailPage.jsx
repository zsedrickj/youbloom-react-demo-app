import { Link, useParams } from 'react-router-dom';
import { ErrorMessage, Loading } from '../components/Status.jsx';
import useFetch from '../hooks/useFetch.js';
import { getUser, getUserPosts } from '../services/api.js';

export default function DetailPage() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(
    () => Promise.all([getUser(id), getUserPosts(id)]),
    [id]
  );
  const [user, posts] = data ?? [];

  return (
    <>
      <Link to="/" className="back">← Back to users</Link>
      {loading && <Loading text="Loading user…" />}
      {error && <ErrorMessage message={error} />}
      {user && (
        <>
          <section className="panel">
            <h1>{user.name}</h1>
            <p className="muted">@{user.username}</p>
            <dl className="details">
              <dt>Email</dt><dd><a href={`mailto:${user.email}`}>{user.email}</a></dd>
              <dt>Phone</dt><dd>{user.phone}</dd>
              <dt>Website</dt><dd><a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></dd>
              <dt>Address</dt><dd>{user.address.street}, {user.address.suite}, {user.address.city} {user.address.zipcode}</dd>
              <dt>Company</dt><dd>{user.company.name}<br /><span className="muted">{user.company.catchPhrase}</span></dd>
            </dl>
          </section>
          <section className="panel">
            <h2>Posts ({posts.length})</h2>
            <ul className="posts">
              {posts.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>
                  <p className="muted">{p.body}</p>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </>
  );
}
