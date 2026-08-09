import React from 'react';

export const Topbar: React.FC = () => {
  return (
    <header className="topbar">
      <div className="topbar-greeting">
        {/* We can make this dynamic later by pulling from a UserContext */}
        <h2>Welcome Home, Roommate!</h2>
      </div>
      <div className="topbar-actions">
        <div className="user-profile">
          <div className="avatar">R</div>
        </div>
      </div>
    </header>
  );
};