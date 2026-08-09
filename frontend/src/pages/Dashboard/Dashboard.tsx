import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import NumberTicker from '../../components/NumberTicker';
import '../../styles/main.css'; 

export default function Dashboard() {
  const navigate = useNavigate();

  // 1. DYNAMIC IDENTITY: Grab the logged-in user's name from the secure vault
  const currentUserFull = localStorage.getItem('nestsync_userName') || "";
  const currentUserFirst = currentUserFull.split(" ")[0]; 

  // 2. STATE MANAGEMENT
  const [expenses, setExpenses] = useState<any[]>([]);
  const [chores, setChores] = useState<any[]>([]);
  const [roommates, setRoommates] = useState<any[]>([]);
  const [status, setStatus] = useState<'loading' | 'idle' | 'error'>('loading');

  // 3. FETCH DATA ON LOAD
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [expensesData, choresData, usersData] = await Promise.all([
          api.getExpenses(),
          api.getChores(),
          api.getUsers()
        ]);

        setExpenses(expensesData);
        setChores(choresData);
        setRoommates(usersData);
        setStatus('idle');
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
        setStatus('error');
      }
    };

    fetchDashboardData();
  }, []);

  // 4. THE BULLETPROOF MATH ENGINE (Case-Insensitive)
  let youOwe = 0;
  let youAreOwed = 0;

  const safeCompare = (name1?: string, name2?: string) => 
    (name1 || "").toLowerCase().trim() === (name2 || "").toLowerCase().trim();

  expenses.forEach(exp => {
    // A. Find your percentage
    let myPercentage = 0;
    if (exp.splits) {
      for (const [splitName, percentage] of Object.entries(exp.splits)) {
        if (safeCompare(splitName, currentUserFull) || safeCompare(splitName, currentUserFirst)) {
          myPercentage = Number(percentage) || 0;
          break; 
        }
      }
    }

    // B. Calculate based on who paid
    if (safeCompare(exp.payerName, currentUserFull)) {
      // You paid the bill. People owe you the Total minus your personal share.
      const myShareAmount = (exp.amount * myPercentage) / 100;
      youAreOwed += (exp.amount - myShareAmount);
    } else {
      // Someone else paid. You owe them your specific percentage.
      youOwe += (exp.amount * myPercentage) / 100;
    }
  });

  const netBalance = youAreOwed - youOwe;

  if (status === 'loading') return <div style={{ padding: '40px' }}>Loading Dashboard...</div>;
  if (status === 'error') return <div style={{ padding: '40px', color: 'red' }}>Error loading data. Please check your connection.</div>;

  return (
    <div className="page-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
      
      {/* LEFT COLUMN */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Balance Summary */}
        <div className="expense-card">
          <h3 style={{ marginBottom: '20px' }}>Balance Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            
            <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '12px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <p style={{ color: '#64748b', fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>Net Balance</p>
              <h2 style={{ color: netBalance >= 0 ? '#10b981' : '#ef4444', margin: '8px 0', fontSize: '32px' }}>
                <NumberTicker value={Math.abs(netBalance)} prefix={netBalance < 0 ? '-' : ''} isPositive={netBalance >= 0} />
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>Overall status</p>
            </div>

            <div style={{ padding: '24px', background: '#fef2f2', borderRadius: '12px', textAlign: 'center', border: '1px solid #fee2e2' }}>
              <p style={{ color: '#991b1b', fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>You Owe</p>
              <h2 style={{ color: '#ef4444', margin: '8px 0', fontSize: '32px' }}>
                <NumberTicker value={youOwe} isPositive={false} />
              </h2>
              <p style={{ color: '#fca5a5', fontSize: '14px' }}>Payable amount</p>
            </div>

            <div style={{ padding: '24px', background: '#f0fdf4', borderRadius: '12px', textAlign: 'center', border: '1px solid #dcfce3' }}>
              <p style={{ color: '#166534', fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>You Are Owed</p>
              <h2 style={{ color: '#10b981', margin: '8px 0', fontSize: '32px' }}>
                <NumberTicker value={youAreOwed} isPositive={false} />
              </h2>
              <p style={{ color: '#86efac', fontSize: '14px' }}>Money others owe you</p>
            </div>

          </div>
        </div>

        {/* Recent Activity */}
        <div className="expense-card">
          <h3 style={{ marginBottom: '20px' }}>Recent Activity</h3>
          <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px', border: '1px solid #e2e8f0' }}>
            {expenses.length === 0 ? (
              <p style={{ color: '#64748b', textAlign: 'center', margin: 0 }}>No recent activity yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {expenses.slice().reverse().map((exp, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '16px', borderBottom: index !== expenses.length - 1 ? '1px solid #e2e8f0' : 'none', paddingBottom: index !== expenses.length - 1 ? '16px' : '0' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#1e293b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                      {exp.payerName ? exp.payerName.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div>
                      <p style={{ margin: 0, color: '#334155', fontWeight: 500 }}>
                        {safeCompare(exp.payerName, currentUserFull) ? "You" : exp.payerName} added an expense: {exp.description}
                      </p>
                      <span style={{ color: '#64748b', fontSize: '12px' }}>${exp.amount.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Quick Actions */}
        <div className="expense-card">
          <h3 style={{ marginBottom: '20px' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button className="action-btn-small" onClick={() => navigate('/assign-chores')} style={{ padding: '12px', background: '#e0f2fe', color: '#0369a1', cursor: 'pointer', borderRadius: '8px', border: 'none', fontWeight: 500 }}>Assign Chores</button>
            <button className="action-btn-small" onClick={() => navigate('/expenses')} style={{ padding: '12px', background: '#e0f2fe', color: '#0369a1', cursor: 'pointer', borderRadius: '8px', border: 'none', fontWeight: 500 }}>Add Expense</button>
            <button className="action-btn-small" onClick={() => navigate('/chores')} style={{ padding: '12px', background: '#e0f2fe', color: '#0369a1', cursor: 'pointer', borderRadius: '8px', border: 'none', fontWeight: 500 }}>New Chore</button>
            <button className="action-btn-small" onClick={() => navigate('/groceries')} style={{ padding: '12px', background: '#e0f2fe', color: '#0369a1', cursor: 'pointer', borderRadius: '8px', border: 'none', fontWeight: 500 }}>Add Grocery</button>
            <button className="action-btn-small" onClick={() => navigate('/maintenance')} style={{ padding: '12px', gridColumn: 'span 2', background: '#f1f5f9', color: '#475569', cursor: 'pointer', borderRadius: '8px', border: 'none', fontWeight: 500 }}>Report Issue</button>
          </div>
        </div>

        {/* Dynamic Roommates List */}
        <div className="expense-card">
          <h3 style={{ marginBottom: '20px' }}>Roommates</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {roommates.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>No roommates found.</p>
            ) : (
              roommates.map((user, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: index !== roommates.length - 1 ? '12px' : '0', borderBottom: index !== roommates.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                  
                  {/* Dynamic Avatar Circle */}
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0f172a', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px' }}>
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  
                  {/* User Name */}
                  <span style={{ fontWeight: 500, color: '#334155' }}>
                    {user.name} 
                    {safeCompare(user.name, currentUserFull) && (
                      <span style={{ marginLeft: '8px', fontSize: '12px', background: '#e2e8f0', padding: '2px 8px', borderRadius: '12px', color: '#64748b' }}>You</span>
                    )}
                  </span>
                </div>
              ))
            )}

          </div>
        </div>

      </div>
    </div>
  );
}