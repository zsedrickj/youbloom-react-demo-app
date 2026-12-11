import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(null);

  if (isLoggedIn) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = login(phone);
    setError(err);
    if (!err) navigate('/', { replace: true });
  };

  return (
    <div className="login-wrap">
      <form className="panel login" onSubmit={handleSubmit} noValidate>
        <h1>Log in</h1>
        <p className="muted">Use your phone number with country code.</p>
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          type="tel"
          className={`input ${error ? 'input-error' : ''}`}
          placeholder="+254712345678"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'phone-error' : undefined}
          autoFocus
        />
        {error && (
          <p id="phone-error" className="field-error" role="alert">{error}</p>
        )}
        <button type="submit" className="btn">Log in</button>
        <p className="hint muted">Demo number: +254712345678</p>
      </form>
    </div>
  );
}
