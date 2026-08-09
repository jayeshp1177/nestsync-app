import React, { useState } from 'react';
import { api } from '../../services/api';
import '../../styles/components/expense.css';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      // THE REAL API CALL (Make sure this is NOT commented out!)
      await api.signup(formData);
      
      setStatus('success');
      window.location.href = '/login'; // Send them to log in after signing up
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f8fafc' }}>
      <div className="expense-card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '28px', color: '#0f172a', marginBottom: '8px' }}>Join NestSync 🏠</h2>
          <p style={{ color: '#64748b', fontSize: '15px' }}>Create an account to join your household.</p>
        </div>

        <form className="form-grid" onSubmit={handleSignup} style={{ marginTop: 0 }}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g., Jane Doe"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              required 
            />
          </div>
          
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
            <label>Password</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="Create a strong password"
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
            {status === 'loading' ? 'Creating Account...' : 'Sign Up'}
          </button>

          {status === 'error' && <div className="error-msg">Failed to create account.</div>}
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
          Already have an account? <a href="/login" style={{ color: '#0ea5e9', textDecoration: 'none', fontWeight: 600 }}>Log in</a>
        </div>
      </div>
    </div>
  );
}