import { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    fetch('http://localhost:5000/weatherforecast')
      .then(response => response.json())
      .then(data => {
        setMessage('Data successfully fetched from .NET!');
        console.log(data);
      })
      .catch(() => {
        setMessage('Could not connect to .NET API');
      });
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Full-Stack Hello World</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
