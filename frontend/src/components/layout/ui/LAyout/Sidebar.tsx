import React from 'react';
// Assuming you install lucide-react, otherwise you can comment these out
import { Home, DollarSign, ClipboardList, CheckSquare, ShoppingCart, Wrench, Users } from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
  { name: 'Expense', path: '/expenses', icon: <DollarSign size={20} /> },
  { name: 'Chore Board', path: '/chores', icon: <ClipboardList size={20} /> },
  { name: 'Assign Chores', path: '/assign-chores', icon: <CheckSquare size={20} /> },
  { name: 'Groceries', path: '/groceries', icon: <ShoppingCart size={20} /> },
  { name: 'Maintenance', path: '/maintenance', icon: <Wrench size={20} /> },
  { name: 'Groups', path: '/groups', icon: <Users size={20} /> },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        {/* Placeholder for the actual logo SVG */}
        <h1>NestSync <span>🏠</span></h1>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.name} className="nav-item">
              <a href={item.path} className="nav-link">
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};