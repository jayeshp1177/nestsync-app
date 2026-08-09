import React, { useState } from 'react';
import { api } from '../../services/api';
import '../../styles/components/expense.css';

export default function Login({ onLoginSuccess }: { onLoginSuccess?: () => void }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

 const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      // 1. Get the response from Spring Boot
      const response = await api.login(formData);
      
      // 2. Catch the wristband and save it to the browser's vault!
      if (response.token) {
        localStorage.setItem('nestsync_token', response.token);
        localStorage.setItem('nestsync_userName', response.name);
      }
      
      setStatus('success');
      onLoginSuccess?.(); 
      window.location.href = '/dashboard'; 
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f8fafc' }}>
      <div className="expense-card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '28px', color: '#0f172a', marginBottom: '8px' }}>Welcome Back</h2>
          <p style={{ color: '#64748b', fontSize: '15px' }}>Log in to manage your household.</p>
        </div>

        <form className="form-grid" onSubmit={handleLogin} style={{ marginTop: 0 }}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="name@example.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              required 
            />
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label>Password</label>
              <a href="#" style={{ fontSize: '12px', color: '#0ea5e9', textDecoration: 'none' }}>Forgot?</a>
            </div>
            <input 
              type="password" 
              className="form-control" 
              placeholder="Enter your password"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              required 
            />
          </div>

          <button 
            type="submit" 
            className={`save-btn ${status === 'loading' ? 'loading' : ''}`}
            disabled={status === 'loading'}
            style={{ marginTop: '10px' }}
          >
            {status === 'loading' ? 'Logging in...' : 'Log In'}
          </button>

          {status === 'error' && <div className="error-msg">Invalid email or password.</div>}
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
          Don't have an account? <a href="/signup" style={{ color: '#0ea5e9', textDecoration: 'none', fontWeight: 600 }}>Sign up</a>
        </div>
      </div>
    </div>
  );
}