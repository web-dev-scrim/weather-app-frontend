import { useState } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`http://localhost:8686/api/weather?city=${encodeURIComponent(city)}`);
      if (!res.ok) throw new Error('City not found');
      const data = await res.json();
      setWeather(data);
    } catch (e) {
      setError(e.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Spring + React Weather</h1>
      <input
        value={city}
        onChange={e => setCity(e.target.value)}
        placeholder="Enter city"
      />
      <button onClick={fetchWeather} disabled={loading}>
        {loading ? 'Loading…' : 'Get Weather'}
      </button>

      {error && <p style={{color: 'red'}}>{error}</p>}

      {weather && (
        <div className="card">
          <h2>{weather.city}</h2>
          <p>{weather.description}</p>
          <p>{weather.tempC.toFixed(1)} °C</p>
        </div>
      )}
    </div>
  );
}

export default App;