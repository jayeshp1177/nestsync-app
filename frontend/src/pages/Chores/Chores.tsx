import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Chore, User } from '../../types';
import '../../styles/components/chores.css';

export default function Chores() {
  const [chores, setChores] = useState<Chore[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', dueDate: '', assignedTo: '', status: 'Pending Tasks'
  });

  // Fetch data on load
  useEffect(() => {
    api.getChores().then(setChores).catch(console.error);
    api.getUsers().then(setUsers).catch(console.error);
  }, []);

  const handleSaveChore = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newChore = await api.createChore(formData);
      setChores([...chores, newChore]);
      setShowForm(false);
      setFormData({ title: '', description: '', dueDate: '', assignedTo: '', status: 'Pending Tasks' });
    } catch (error) {
      console.error("Failed to save chore", error);
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      const updated = await api.updateChoreStatus(id, newStatus);
      // Update local state to reflect the change immediately
      setChores(chores.map(c => c.id === id ? updated : c));
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const columns = ['Pending Tasks', 'In Progress', 'Completed'];

  return (
    <div className="chore-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 className="page-title" style={{ marginBottom: 0 }}>Chore Board</h2>
        <button 
          className="save-btn" 
          style={{ width: 'auto', marginTop: 0, padding: '10px 20px' }}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ New Chore'}
        </button>
      </div>

      {showForm && (
        <div className="expense-card" style={{ marginBottom: '24px', maxWidth: '100%' }}>
          <h3>Add New Chore</h3>
          <form className="form-row" onSubmit={handleSaveChore}>
            <div className="form-group">
              <input className="form-control" placeholder="Chore Title (e.g., Vacuum Living Room)" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div className="form-group">
              <select className="form-control" value={formData.assignedTo} onChange={e => setFormData({...formData, assignedTo: e.target.value})} required>
                <option value="">Assign to...</option>
                {users.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <button type="submit" className="save-btn" style={{ marginTop: 0 }}>Save Chore</button>
            </div>
          </form>
        </div>
      )}

      <div className="kanban-board">
        {columns.map(status => (
          <div key={status} className="kanban-column">
            <h3 className="column-title">{status}</h3>
            <div className="chore-list">
              {chores.filter(c => c.status === status).map(chore => (
                <div key={chore.id} className="chore-task-card">
                  <h4>{chore.title}</h4>
                  <p className="assigned-badge">👤 {chore.assignedTo}</p>
                  
                  <div className="task-actions">
                    {status === 'Pending Tasks' && (
                      <button className="action-btn-small start" onClick={() => handleStatusChange(chore.id, 'In Progress')}>Start</button>
                    )}
                    {status === 'In Progress' && (
                      <button className="action-btn-small finish" onClick={() => handleStatusChange(chore.id, 'Completed')}>Complete</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}