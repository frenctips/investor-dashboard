import React from 'react';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <div>
      <header style={styles.header}>
        <h1>Warnock Investment Group</h1>
      </header>
      <Dashboard />
      <footer style={styles.footer}>
        &copy; 2025 Warnock Investment Group. All rights reserved.
      </footer>
    </div>
  );
}

const styles = {
  header: {
    backgroundColor: '#004aad',
    color: 'white',
    padding: '1rem',
    textAlign: 'center',
  },
  footer: {
    marginTop: '2rem',
    padding: '1rem',
    textAlign: 'center',
    color: '#666',
    borderTop: '1px solid #ccc',
  },
};
