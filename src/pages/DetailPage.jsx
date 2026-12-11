import { Link, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar.jsx';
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
      <Link to="/" className="back">Back to people</Link>
      {loading && <Loading text="Loading user…" />}
      {error && <ErrorMessage message={error} />}
      {user && (
        <>
          <section className="profile">
            <Avatar user={user} size="lg" />
            <div>
              <h1>{user.name}</h1>
              <p className="row-sub">@{user.username} at {user.company.name}</p>
            </div>
          </section>

          <dl className="details">
            <div><dt>Email</dt><dd><a href={`mailto:${user.email}`}>{user.email}</a></dd></div>
            <div><dt>Phone</dt><dd>{user.phone}</dd></div>
            <div><dt>Website</dt><dd><a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></dd></div>
            <div><dt>Address</dt><dd>{user.address.street}, {user.address.suite}<br />{user.address.city} {user.address.zipcode}</dd></div>
            <div className="wide"><dt>Company</dt><dd>{user.company.name}<br /><span className="row-sub">“{user.company.catchPhrase}”</span></dd></div>
          </dl>

          <h2 className="section-title">Posts <span className="count">{posts.length}</span></h2>
          <ul className="posts">
            {posts.map((p) => (
              <li key={p.id}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
