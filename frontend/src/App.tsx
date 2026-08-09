import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';

// Import all your pages
import Dashboard from './pages/Dashboard/Dashboard';
import Expenses from './pages/Expenses/Expenses';
import Chores from './pages/Chores/Chores';
import AssignChores from './pages/AssignChores/AssignChores';
import Groceries from './pages/Groceries/Groceries';
import Maintenance from './pages/Maintenance/Maintenance';
import Groups from './pages/Groups/Groups';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';

// --- THE SIDEBAR COMPONENT ---
// We extract this so it only shows up when you are logged in!
const Sidebar = ({ onLogout }: { onLogout: () => void }) => {
  const location = useLocation(); // To highlight the active menu item

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '🏠' },
    { name: 'Expense', path: '/expenses', icon: '💲' },
    { name: 'Chore Board', path: '/chores', icon: '📋' },
    { name: 'Assign Chores', path: '/assign-chores', icon: '☑️' },
    { name: 'Groceries', path: '/groceries', icon: '🛒' },
    { name: 'Maintenance', path: '/maintenance', icon: '🔧' },
    { name: 'Groups', path: '/groups', icon: '👥' },
  ];

  return (
    <div style={{ 
      width: '260px', 
      background: '#ffffff', 
      borderRight: '1px solid #e2e8f0', 
      padding: '24px', 
      display: 'flex', 
      flexDirection: 'column',
      height: '100vh'
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', marginBottom: '40px' }}>
        NestSync 🏠
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        {menuItems.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.name} 
              to={item.path} 
              style={{
                display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
                borderRadius: '8px', textDecoration: 'none', fontWeight: 500,
                background: isActive ? '#e0f2fe' : 'transparent',
                color: isActive ? '#0369a1' : '#475569',
                transition: 'all 0.2s ease'
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* --- THE LOGOUT BUTTON --- */}
      {/* Pushed to the bottom using margin-top: auto */}
      <button 
        onClick={onLogout}
        style={{
          marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '12px', 
          padding: '12px 16px', borderRadius: '8px', border: 'none',
          background: '#fee2e2', color: '#b91c1c', fontWeight: 600,
          cursor: 'pointer', transition: 'all 0.2s ease', width: '100%',
          textAlign: 'left'
        }}
      >
        <span>🚪</span> Log Out
      </button>
    </div>
  );
};


// --- THE MAIN APP COMPONENT ---
export default function App() {
  // Simple fake authentication state using localStorage
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Check if they are logged in when the app loads
  useEffect(() => {
    const loggedIn = localStorage.getItem('nestsync_auth') === 'true';
    setIsAuthenticated(loggedIn);
  }, []);

  const handleLogin = () => {
    localStorage.setItem('nestsync_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('nestsync_auth');
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className={isAuthenticated ? "app-container" : ""}>
        
        {/* Only show the Sidebar if the user is logged in */}
        {isAuthenticated && <Sidebar onLogout={handleLogout} />}

        <div className={isAuthenticated ? "main-content" : ""}>
          <Routes>
            {/* PUBLIC ROUTES (No sidebar, no auth required) */}
            <Route 
              path="/login" 
              element={!isAuthenticated ? <Login onLoginSuccess={handleLogin} /> : <Navigate to="/dashboard" />} 
            />
            <Route 
              path="/signup" 
              element={!isAuthenticated ? <Signup /> : <Navigate to="/dashboard" />} 
            />

            {/* PROTECTED ROUTES (Requires Login) */}
            {/* If they try to go here without logging in, redirect them to /login */}
            <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/expenses" element={isAuthenticated ? <Expenses /> : <Navigate to="/login" />} />
            <Route path="/chores" element={isAuthenticated ? <Chores /> : <Navigate to="/login" />} />
            <Route path="/assign-chores" element={isAuthenticated ? <AssignChores /> : <Navigate to="/login" />} />
            <Route path="/groceries" element={isAuthenticated ? <Groceries /> : <Navigate to="/login" />} />
            <Route path="/maintenance" element={isAuthenticated ? <Maintenance /> : <Navigate to="/login" />} />
            <Route path="/groups" element={isAuthenticated ? <Groups /> : <Navigate to="/login" />} />

            {/* Catch-all: If they go to the root "/", send to dashboard or login */}
            <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}