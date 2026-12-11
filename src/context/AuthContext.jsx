import { createContext, useContext, useState } from 'react';
import { checkLogin } from '../services/auth.js';

const STORAGE_KEY = 'demo-app-phone';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [phone, setPhone] = useState(() => localStorage.getItem(STORAGE_KEY));

  const login = (input) => {
    const error = checkLogin(input);
    if (error) return error;
    const value = input.trim();
    localStorage.setItem(STORAGE_KEY, value);
    setPhone(value);
    return null;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPhone(null);
  };

  return (
    <AuthContext.Provider value={{ phone, isLoggedIn: Boolean(phone), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
