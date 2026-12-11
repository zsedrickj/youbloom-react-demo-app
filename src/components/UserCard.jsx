import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  return (
    <li>
      <Link to={`/users/${user.id}`} className="card">
        <span className="avatar" aria-hidden="true">{user.name.charAt(0)}</span>
        <span className="card-body">
          <strong>{user.name}</strong>
          <span className="muted">@{user.username} · {user.email}</span>
          <span className="muted">{user.company.name}</span>
        </span>
      </Link>
    </li>
  );
}
