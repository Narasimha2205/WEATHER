import React, { useState } from 'react';
import './WeatherForm.css';

const WeatherForm = ({ onAddCard }) => {
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [temperature, setTemperature] = useState('');
  const [feelsLike, setFeelsLike] = useState('');
  const [condition, setCondition] = useState('');
  const [humidity, setHumidity] = useState('');
  const [wind, setWind] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() === '') {
      alert('City is required');
      return;
    }
    if (isNaN(humidity) || humidity < 0 || humidity > 100) {
      alert('Humidity must be a number between 0 and 100');
      return;
    }
    if (isNaN(wind)) {
      alert('Wind speed must be a number');
      return;
    }

    const newCard = {
      city,
      country,
      temperature: parseFloat(temperature),
      feelsLike: parseFloat(feelsLike),
      condition,
      humidity: parseInt(humidity, 10),
      wind: parseFloat(wind),
      lastUpdated: new Date().toLocaleTimeString(),
    };

    onAddCard(newCard);
    resetForm();
  };

  const resetForm = () => {
    setCity('');
    setCountry('');
    setTemperature('');
    setFeelsLike('');
    setCondition('');
    setHumidity('');
    setWind('');
  };

  return (
    <form onSubmit={handleSubmit} className="weather-form">
      <h2>Add Weather Card</h2>
      <div>
        <label>
          City:
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required />
        </label>
      </div>
      <div>
        <label>
          Country:
          <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Temperature:
          <input type="number" value={temperature} onChange={(e) => setTemperature(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Feels Like:
          <input type="number" value={feelsLike} onChange={(e) => setFeelsLike(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Condition:
          <input type="text" value={condition} onChange={(e) => setCondition(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Humidity (%):
          <input type="number" value={humidity} onChange={(e) => setHumidity(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Wind Speed:
          <input type="number" value={wind} onChange={(e) => setWind(e.target.value)} />
        </label>
      </div>
      <button type="submit">Add Card</button>
    </form>
  );
};

export default WeatherForm;