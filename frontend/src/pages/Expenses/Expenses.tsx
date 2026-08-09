import React, { useState } from 'react';
import { api } from '../../services/api';
import '../../styles/components/expense.css';

export default function Expenses() {
  // 1. Basic form data
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    group: 'Roommates',
    category: 'General',
    splitType: 'Percentage Split'
  });

  // 2. The crucial Split state
  const [splits, setSplits] = useState({
    'Khushi shah': 20,
    'Jayesh Patil': 70,
    'Kunj Patel': 10
  });

  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

  // Helper to update individual percentages safely
  const handleSplitChange = (name: string, value: string) => {
    setSplits(prev => ({
      ...prev,
      [name]: parseInt(value) || 0 
    }));
  };

  const handleSaveExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Safety Check: Do the percentages equal 100?
    const totalPercentage = Object.values(splits).reduce((sum, val) => sum + val, 0);
    if (totalPercentage !== 100) {
      alert(`Whoops! Your percentages add up to ${totalPercentage}%. They need to equal exactly 100%.`);
      return;
    }

    const payload = {
      description: formData.description,
      amount: parseFloat(formData.amount),
      payerName: localStorage.getItem('nestsync_userName') || 'Jayesh Patil', 
      splits: splits 
    };

    // --- OPTIMISTIC UI: Instantly react before the server even knows! ---
    
    // 1. Immediately show the success message
    setStatus('success');
    
    // 2. Instantly wipe the form clean so the user can type another expense
    setFormData({ ...formData, description: '', amount: '' });
    
    // 3. Reset the success message after 3 seconds
    setTimeout(() => setStatus('idle'), 3000);

    // --- BACKGROUND SYNC ---
    try {
      // Notice there is no 'await' here! We fire the request into the void 
      // and let Spring Boot handle it silently while the UI remains instantly responsive.
      api.createExpense(payload as any).catch(err => {
        // Only if something goes terribly wrong do we log it or handle the rollback
        console.error("Background sync failed:", err);
      });
    } catch (error) {
      console.error("Failed to fire request:", error);
    }
  };

  return (
    <div className="page-grid">
      <div className="expense-card" style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        <h3 style={{ marginBottom: '24px' }}>Expense Details</h3>

        <form className="form-grid" onSubmit={handleSaveExpense}>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Title</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g., Pizza Night" 
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Total Amount ($)</label>
              <input 
                type="number" 
                step="0.01"
                className="form-control" 
                placeholder="0.00" 
                value={formData.amount}
                onChange={e => setFormData({...formData, amount: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                className="form-control"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Group</label>
              <select className="form-control" value={formData.group} onChange={e => setFormData({...formData, group: e.target.value})}>
                <option>Roommates</option>
              </select>
            </div>
            <div className="form-group">
              <label>Categories</label>
              <select className="form-control" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option>General</option>
                <option>Groceries</option>
                <option>Utilities</option>
              </select>
            </div>
          </div>

          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Split Type</label>
            <select className="form-control" value={formData.splitType} onChange={e => setFormData({...formData, splitType: e.target.value})}>
              <option>Percentage Split</option>
            </select>
          </div>

          {/* THE SPLIT INPUTS */}
          <div style={{ gridColumn: '1 / -1', background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {Object.entries(splits).map(([name, percentage]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
                <span style={{ fontWeight: 500, color: '#334155' }}>{name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input 
                    type="number" 
                    className="form-control" 
                    style={{ width: '80px', textAlign: 'center' }}
                    value={percentage}
                    onChange={(e) => handleSplitChange(name, e.target.value)}
                  />
                  <span style={{ color: '#64748b', fontWeight: 600 }}>%</span>
                </div>
              </div>
            ))}

          </div>

          <button 
            type="submit" 
            className={`save-btn ${status === 'saving' ? 'loading' : ''}`}
            style={{ gridColumn: '1 / -1', marginTop: '16px' }}
            disabled={status === 'saving'}
          >
            {status === 'saving' ? 'Saving...' : 'Save Expense'}
          </button>
          
          {status === 'success' && <div className="success-msg" style={{ gridColumn: '1 / -1' }}>Expense saved successfully!</div>}
          {status === 'error' && <div className="error-msg" style={{ gridColumn: '1 / -1' }}>Failed to save expense.</div>}
        </form>
      </div>
    </div>
  );
}