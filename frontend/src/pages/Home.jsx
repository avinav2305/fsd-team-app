import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '90vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '40px',
    }}>
      <h1 style={{
        fontSize: '56px',
        fontWeight: '800',
        letterSpacing: '4px',
        color: '#00e5ff',
        marginBottom: '16px',
      }}>TEAM UNITECH</h1>
      <p style={{
        fontSize: '18px',
        color: '#aaaaaa',
        marginBottom: '48px',
        maxWidth: '500px',
      }}>Welcome to our team management portal. Add and explore team members below.</p>
      <div style={{ display: 'flex', gap: '20px' }}>
        <button onClick={() => navigate('/add')} style={{
          padding: '14px 36px',
          backgroundColor: '#00e5ff',
          color: '#000',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600',
        }}>Add Member</button>
        <button onClick={() => navigate('/view')} style={{
          padding: '14px 36px',
          backgroundColor: 'transparent',
          color: '#00e5ff',
          border: '2px solid #00e5ff',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600',
        }}>View Members</button>
      </div>
    </div>
  );
}