import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const getStyle = (path) => ({
    padding: '10px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '500',
    display: 'block',
    marginBottom: '8px',
    backgroundColor: location.pathname === path ? '#2563eb' : 'transparent',
    color: location.pathname === path ? '#ffffff' : '#374151',
  });

  return (
    <aside style={{
      width: '260px',
      backgroundColor: '#ffffff',
      boxShadow: '2px 0 5px rgba(0,0,0,0.05)',
      height: '100vh',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      borderRight: '1px solid #e5e7eb'
    }}>
      <div style={{ flex: 1 }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px' }}>Navigation</h2>
        <Link to="/dashboard" style={getStyle('/dashboard')}>Dashboard</Link>
        <Link to="/projects" style={getStyle('/projects')}>All Projects</Link>
        <Link to="/projects/create" style={getStyle('/projects/create')}>Create Project</Link>
        <Link to="/profile" style={getStyle('/profile')}>Profile</Link>
      </div>
    </aside>
  );
};

export default Sidebar;