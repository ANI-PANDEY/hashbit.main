import React, { useState, useEffect } from 'react';

const App = () => {
  const [iplData, setIplData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://my-json-server.typicode.com/FreSauce/json-ipl/data')
      .then((response) => response.json())
      .then((data) => {
        const sortedData = data.sort((a, b) => a.NRR - b.NRR);
        setIplData(sortedData);
        setLoading(false);
      })
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>IPL Season 2022 Points Table</h1>
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th>No</th>
            <th>Team</th>
            <th>Matches</th>
            <th>Won</th>
            <th>Lost</th>
            <th>Tied</th>
            <th>NRR</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {iplData.map((team, index) => (
            <tr key={team.id} style={index % 2 === 0 ? styles.evenRow : styles.oddRow}>
              <td>{index + 1}</td>
              <td>{team.Team}</td>
              <td>{team.Matches}</td>
              <td>{team.Won}</td>
              <td>{team.Lost}</td>
              <td>{team.Tied}</td>
              <td>{team.NRR}</td>
              <td>{team.Points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
    boxShadow: '0 2px 15px rgba(0,0,0,0.1)',
  },
  headerRow: {
    backgroundColor: '#003366',
    color: '#ffffff',
    textAlign: 'left',
  },
  evenRow: {
    backgroundColor: '#e61515ff',
  },
  oddRow: {
    backgroundColor: '#0c0c0cff',
  },
};
export default App;