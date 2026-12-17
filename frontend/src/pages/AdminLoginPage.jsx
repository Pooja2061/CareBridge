import React, { useState } from 'react';
import { loginApi } from '../services/adminApi';

export default function AdminLoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('admin@carebridge.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { ok, data } = await loginApi(email, password);
      if (!ok) {
        setError(data.message || 'Login failed');
        return;
      }
      if (data.user.role !== 'admin') {
        setError('Access denied. Please use an Admin account.');
        return;
      }
      onLoginSuccess(data.token, data.user);
    } catch {
      setError('Cannot connect to backend server on port 5001.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-[#EAE5DC] p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-[#112A22]">CareBridge.</h1>
          <p className="text-xs tracking-widest uppercase text-[#6B726E] mt-1">Admin Panel Login</p>
        </div>
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1F2D27] mb-1">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD6CC]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1F2D27] mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD6CC]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-[#112A22] hover:bg-[#193B30] text-white font-medium rounded-lg"
          >
            Sign in as Admin
          </button>
        </form>
      </div>
    </div>
  );
}