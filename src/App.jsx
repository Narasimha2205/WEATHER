import { useState, useEffect } from "react";
import WeatherForm from "./WeatherForm";
import WeatherCard from "./WeatherCard";
import "./App.css";

function App() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("weatherCards");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("weatherCards", JSON.stringify(cards));
  }, [cards]);

  const addCard = (data) => {
    const newCard = {
      ...data,
      id: Date.now(),
      updatedAt: new Date().toISOString(),
    };
    setCards([newCard, ...cards]);
  };

  const removeCard = (id) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all cards?")) {
      setCards([]);
    }
  };

  return (
    <div className="app-container">
      <h1>Weather Cards Grid</h1>
      <WeatherForm onAdd={addCard} />
      {cards.length > 0 ? (
        <>
          <button className="clear-all" onClick={clearAll}>
            Clear All
          </button>
          <div className="cards-grid">
            {cards.map((card) => (
              <WeatherCard key={card.id} data={card} onRemove={removeCard} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <p>No weather cards yet.</p>
          <p>Use the form above to add one!</p>
        </div>
      )}
    </div>
  );
}

export default App;
