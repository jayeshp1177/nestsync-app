import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { User } from '../../types';
import '../../styles/components/expense.css'; 
import '../../styles/components/chores.css'; 

export default function Groups() {
  const [users, setUsers] = useState<User[]>([]);
  
  // NEW: State for the invitation form
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteStatus, setInviteStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    api.getUsers().then(setUsers).catch(console.error);
  }, []);

  // NEW: Function to handle sending the invite
  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    setInviteStatus('sending');

    try {
      // THE REAL API CALL!
      await api.sendInvitation(inviteEmail);

      setInviteStatus('success');
      setInviteEmail(''); 
      setTimeout(() => setInviteStatus('idle'), 3000);

    } catch (error) {
      console.error("Failed to send invite", error);
      setInviteStatus('error');
    }
  };

  return (
    <div className="page-grid">
      
      {/* Left Column: Current Group */}
      <div className="expense-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>Household: Roommates</h3>
          <span className="assigned-badge" style={{ marginBottom: 0, background: '#dcfce7', color: '#166534' }}>Active</span>
        </div>
        
        <p style={{ color: '#475569', marginBottom: '24px', fontSize: '15px' }}>
          Manage your household members. Everyone listed here can add expenses, assign chores, and report maintenance issues.
        </p>

        <div className="split-list">
          {users.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Loading members...</p>
          ) : (
            users.map(user => (
              <div className="split-item" key={user.id} style={{ padding: '12px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%', 
                    background: '#0f172a', 
                    color: 'white', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontWeight: '600',
                    fontSize: '16px'
                  }}>
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', color: '#0f172a' }}>{user.name}</div>
                    <div style={{ fontSize: '13px', color: '#64748b' }}>Joined April 2026</div>
                  </div>
                </div>
                <button className="action-btn-small" style={{ background: 'transparent', border: '1px solid #cbd5e1', color: '#475569' }}>
                  Manage
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Column: Invite Form */}
      <div className="expense-card" style={{ height: 'fit-content' }}>
        <h3>Invite a Roommate</h3>
        <p style={{ color: '#475569', margin: '12px 0 20px 0', fontSize: '14px' }}>
          Send an email invitation to add someone to your NestSync household.
        </p>
        
        {/* FIXED: Hooked up the form submission and input tracking */}
        <form className="form-group" onSubmit={handleSendInvite}>
          <label>Email Address</label>
          <input 
            type="email" 
            className="form-control" 
            placeholder="e.g., newroommate@email.com" 
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            disabled={inviteStatus === 'sending'}
            required 
          />
          <button 
            type="submit" 
            className={`save-btn ${inviteStatus === 'sending' ? 'loading' : ''}`}
            disabled={inviteStatus === 'sending'}
          >
            {inviteStatus === 'sending' ? 'Sending...' : 'Send Invitation'}
          </button>

          {/* Feedback Messages */}
          {inviteStatus === 'success' && (
            <div className="success-msg">Invitation sent successfully!</div>
          )}
          {inviteStatus === 'error' && (
            <div className="error-msg">Failed to send invitation. Please try again.</div>
          )}
        </form>
      </div>

    </div>
  );
}