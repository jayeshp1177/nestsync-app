import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { User, Chore } from '../../types';
import '../../styles/components/expense.css'; // Reusing our premium form styling

export default function AssignChores() {
  const [users, setUsers] = useState<User[]>([]);
  const [chores, setChores] = useState<Chore[]>([]);
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    assignedTo: '',
    status: 'Pending Tasks' // Default status for the Kanban board
  });

  useEffect(() => {
    // Fetch users for the dropdown and chores for the workload summary
    Promise.all([api.getUsers(), api.getChores()])
      .then(([usersData, choresData]) => {
        setUsers(usersData);
        setChores(choresData);
      })
      .catch(console.error);
  }, []);

  const handleAssignChore = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('saving');
    
    try {
      const newChore = await api.createChore(formData);
      // Update the local list so the workload summary updates instantly
      setChores([...chores, newChore]); 
      
      setStatus('success');
      // Clear the text fields but keep the assignee to make multiple assignments easier
      setFormData({ ...formData, title: '', description: '', dueDate: '' }); 
      
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error("Failed to assign chore", error);
      setStatus('error');
    }
  };

  // Calculate workload: How many active tasks does a person have right now?
  const getWorkload = (userName: string) => {
    return chores.filter(c => c.assignedTo === userName && c.status !== 'Completed').length;
  };

  return (
    <div className="page-grid">
      
      {/* Left Column: The Assignment Form */}
      <div className="expense-card">
        <h3>Assign a New Chore</h3>
        <p style={{ color: '#475569', marginBottom: '20px', fontSize: '14px' }}>
          Create a new task and assign it to a roommate. It will automatically appear on the Chore Board.
        </p>

        <form className="form-grid" onSubmit={handleAssignChore}>
          <div className="form-group">
            <label>Chore Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., Take out the trash"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Description (Optional)</label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="Any specific instructions..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Assign To</label>
              <select
                className="form-control"
                value={formData.assignedTo}
                onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
                required
              >
                <option value="">Select a roommate...</option>
                {users.map(u => (
                  <option key={u.id} value={u.name}>{u.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                className="form-control"
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className={`save-btn ${status === 'saving' ? 'loading' : ''}`}
            disabled={status === 'saving'}
          >
            {status === 'saving' ? 'Assigning...' : 'Assign Chore'}
          </button>

          {status === 'success' && <div className="success-msg">Chore assigned successfully!</div>}
          {status === 'error' && <div className="error-msg">Failed to assign. Please try again.</div>}
        </form>
      </div>

      {/* Right Column: Workload Summary */}
      <div className="expense-card" style={{ height: 'fit-content' }}>
        <h3>Current Workload</h3>
        <p style={{ color: '#475569', marginBottom: '20px', fontSize: '14px' }}>
          Active (Pending & In Progress) tasks per roommate.
        </p>

        <div className="split-list">
          {users.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#64748b' }}>Loading...</p>
          ) : (
            users.map(user => {
              const activeCount = getWorkload(user.name);
              // If someone has more than 2 chores, show a warning red color, otherwise normal blue
              const isOverloaded = activeCount >= 3; 

              return (
                <div className="split-item" key={user.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: '#0f172a', color: 'white', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', fontWeight: '600', fontSize: '14px'
                    }}>
                      {user.name.charAt(0)}
                    </div>
                    <span style={{ fontWeight: '500' }}>{user.name}</span>
                  </div>
                  
                  <div style={{
                    background: isOverloaded ? '#fee2e2' : '#e0f2fe',
                    color: isOverloaded ? '#991b1b' : '#0369a1',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}>
                    {activeCount} active task{activeCount !== 1 ? 's' : ''}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
}