import React, { useState } from 'react';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('cb_token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('cb_user') || 'null'));

  const handleLoginSuccess = (newToken, newUser) => {
    localStorage.setItem('cb_token', newToken);
    localStorage.setItem('cb_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('cb_token');
    localStorage.removeItem('cb_user');
    setToken('');
    setUser(null);
  };

  if (!token) {
    return <AdminLoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return <AdminDashboardPage token={token} user={user} onLogout={handleLogout} />;
}