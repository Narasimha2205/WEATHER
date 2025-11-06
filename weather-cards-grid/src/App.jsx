import { useState, useEffect } from 'react';
import WeatherForm from './components/WeatherForm';
import CardsGrid from './components/CardsGrid';
import useLocalStorage from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [weatherCards, setWeatherCards] = useLocalStorage('weatherCards', []);
  
  const addCard = (card) => {
    setWeatherCards([...weatherCards, card]);
  };

  const removeCard = (index) => {
    const updatedCards = weatherCards.filter((_, i) => i !== index);
    setWeatherCards(updatedCards);
  };

  const clearCards = () => {
    if (window.confirm('Are you sure you want to clear all cards?')) {
      setWeatherCards([]);
    }
  };

  return (
    <div className="app">
      <h1>Weather Cards</h1>
      <WeatherForm addCard={addCard} />
      <button className="clear-button" onClick={clearCards}>Clear All</button>
      {weatherCards.length === 0 ? (
        <p className="empty-state">No weather cards available. Add some!</p>
      ) : (
        <CardsGrid weatherCards={weatherCards} removeCard={removeCard} />
      )}
    </div>
  );
}

export default App;