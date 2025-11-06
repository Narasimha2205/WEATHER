import { useState } from "react";

function WeatherForm({ onAdd }) {
  const [form, setForm] = useState({
    city: "",
    country: "",
    unit: "°C",
    temperature: "",
    feels: "",
    condition: "",
    humidity: "",
    wind: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.city.trim()) {
      alert("City is required!");
      return;
    }
    if (form.humidity && isNaN(form.humidity)) {
      alert("Humidity must be a number!");
      return;
    }
    if (form.wind && isNaN(form.wind)) {
      alert("Wind speed must be a number!");
      return;
    }
    onAdd(form);
    setForm({
      city: "",
      country: "",
      unit: "°C",
      temperature: "",
      feels: "",
      condition: "",
      humidity: "",
      wind: "",
    });
  };

  return (
    <form className="weather-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>City *</label>
        <input name="city" value={form.city} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label>Country</label>
        <input name="country" value={form.country} onChange={handleChange} />
      </div>
      <div className="form-group small">
        <label>Unit</label>
        <select name="unit" value={form.unit} onChange={handleChange}>
          <option value="°C">°C</option>
          <option value="°F">°F</option>
        </select>
      </div>
      <div className="form-group small">
        <label>Temp</label>
        <input name="temperature" value={form.temperature} onChange={handleChange} />
      </div>
      <div className="form-group small">
        <label>Feels</label>
        <input name="feels" value={form.feels} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label>Condition</label>
        <input name="condition" value={form.condition} onChange={handleChange} />
      </div>
      <div className="form-group small">
        <label>Humidity %</label>
        <input name="humidity" value={form.humidity} onChange={handleChange} />
      </div>
      <div className="form-group small">
        <label>Wind</label>
        <input name="wind" value={form.wind} onChange={handleChange} />
      </div>
      <button type="submit">Add</button>
    </form>
  );
}

export default WeatherForm;
