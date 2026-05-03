import React from 'react';
import { Link } from 'react-router-dom';

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 40px',
    backgroundColor: '#1a1a1a',
    borderBottom: '1px solid #2e2e2e',
  },
  logo: {
    fontSize: '20px',
    fontWeight: '700',
    letterSpacing: '2px',
    color: '#00e5ff',
  },
  links: {
    display: 'flex',
    gap: '24px',
  },
  link: {
    color: '#cccccc',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'color 0.2s',
  }
};

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>TEAM APP</div>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/add" style={styles.link}>Add Member</Link>
        <Link to="/view" style={styles.link}>View Members</Link>
      </div>
    </nav>
  );
}