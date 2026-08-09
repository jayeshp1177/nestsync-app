import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

// Global Styles
import './styles/layout.css';
import './styles/main.css';
import './styles/variables.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);