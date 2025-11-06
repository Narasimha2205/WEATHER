import { useEffect, useState } from "react";

function WeatherCard({ data, onRemove }) {
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    const update = () => {
      const diff = Math.floor((Date.now() - new Date(data.updatedAt)) / 60000);
      setTimeAgo(diff === 0 ? "just now" : `${diff} min ago`);
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, [data.updatedAt]);

  const getIcon = (cond) => {
    const c = cond.toLowerCase();
    if (c.includes("rain")) return "🌧️";
    if (c.includes("cloud")) return "☁️";
    if (c.includes("sun") || c.includes("clear")) return "☀️";
    if (c.includes("snow")) return "❄️";
    if (c.includes("fog") || c.includes("haze")) return "🌫️";
    return "🌤️";
  };

  return (
    <div className="weather-card">
      <button className="remove" onClick={() => onRemove(data.id)}>✕</button>
      <div className="card-header">
        <h2>{data.city}</h2>
        <span className="country">{data.country}</span>
      </div>
      <div className="temp">
        {Math.round(data.temperature)}{data.unit}
      </div>
      <div className="condition">
        {getIcon(data.condition)} {data.condition}
      </div>
      <div className="meta">
        <p>Feels like: {Math.round(data.feels)}{data.unit}</p>
        <p>Humidity: {data.humidity}%</p>
        <p>Wind: {Number(data.wind).toFixed(1)} km/h</p>
        <p className="time">Updated {timeAgo}</p>
      </div>
    </div>
  );
}

export default WeatherCard;
