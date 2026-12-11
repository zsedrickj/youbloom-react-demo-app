import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { phone, logout } = useAuth();
  return (
    <header className="header">
      <Link to="/" className="brand">Directory</Link>
      <div className="header-right">
        <span className="header-phone">{phone}</span>
        <button className="btn btn-ghost" onClick={logout}>Log out</button>
      </div>
    </header>
  );
}
