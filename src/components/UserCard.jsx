import { Link } from 'react-router-dom';
import Avatar from './Avatar.jsx';

export default function UserCard({ user }) {
  return (
    <li>
      <Link to={`/users/${user.id}`} className="row">
        <Avatar user={user} />
        <span className="row-main">
          <span className="row-name">{user.name}</span>
          <span className="row-sub">{user.email}</span>
        </span>
        <span className="row-company">{user.company.name}</span>
      </Link>
    </li>
  );
}
