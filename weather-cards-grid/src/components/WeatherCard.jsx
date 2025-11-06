import React from 'react';

const WeatherCard = ({ weather, onRemove }) => {
  const { city, country, temperature, feelsLike, condition, humidity, wind, lastUpdated } = weather;

  return (
    <div className="weather-card">
      <h2>{city}, {country}</h2>
      <p className="temperature">{temperature}°</p>
      <p className="feels-like">Feels like: {feelsLike}°</p>
      <p className="condition">{condition}</p>
      <p className="humidity">Humidity: {humidity}%</p>
      <p className="wind">Wind: {wind} km/h</p>
      <p className="last-updated">Last updated: {lastUpdated} min ago</p>
      <button onClick={onRemove} className="remove-button">Remove</button>
    </div>
  );
};

export default WeatherCard;