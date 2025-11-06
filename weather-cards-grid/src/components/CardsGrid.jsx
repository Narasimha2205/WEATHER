import React from 'react';
import WeatherCard from './WeatherCard';
import './CardsGrid.css';

const CardsGrid = ({ weatherData, onRemoveCard }) => {
  return (
    <div className="cards-grid">
      {weatherData.length === 0 ? (
        <div className="empty-state">
          <h2>No Weather Cards Available</h2>
          <p>Please add weather details to see them displayed here.</p>
        </div>
      ) : (
        weatherData.map((data, index) => (
          <WeatherCard key={index} data={data} onRemove={() => onRemoveCard(index)} />
        ))
      )}
    </div>
  );
};

export default CardsGrid;