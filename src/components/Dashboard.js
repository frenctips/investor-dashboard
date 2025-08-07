import React, { useState, useEffect } from 'react';

export default function Dashboard() {
  const [investments, setInvestments] = useState([
    { id: 1, property: 'Miami Luxury Villa', shares: 10, value: 50000 },
    { id: 2, property: 'NYC Penthouse', shares: 5, value: 75000 },
    { id: 3, property: 'LA Modern House', shares: 8, value: 60000 },
  ]);

  const [totalValue, setTotalValue] = useState(0);

  useEffect(() => {
    const total = investments.reduce((sum, inv) => sum + inv.value, 0);
    setTotalValue(total);
  }, [investments]);

  return (
    <main style={styles.main}>
      <h2>Your Investments</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Property</th>
            <th>Shares Owned</th>
            <th>Current Value (USD)</th>
          </tr>
        </thead>
        <tbody>
          {investments.map(inv => (
            <tr key={inv.id}>
              <td>{inv.property}</td>
              <td>{inv.shares}</td>
              <td>${inv.value.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Total Portfolio Value: ${totalValue.toLocaleString()}</h3>
      <button style={styles.investButton} onClick={() => alert('Investment functionality coming soon!')}>
        Invest More USDT
      </button>
    </main>
  );
}

const styles = {
  main: {
    maxWidth: '900px',
    margin: '2rem auto',
    padding: '1rem',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '1rem',
  },
  investButton: {
    backgroundColor: '#004aad',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    cursor: 'pointer',
    borderRadius: '4px',
    fontSize: '1rem',
  },
};
