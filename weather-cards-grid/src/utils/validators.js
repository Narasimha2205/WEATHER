export const validateWeatherForm = (data) => {
  const errors = {};
  
  if (!data.city) {
    errors.city = "City is required.";
  }

  if (!data.country) {
    errors.country = "Country code is required.";
  }

  if (data.temperature !== undefined && isNaN(data.temperature)) {
    errors.temperature = "Temperature must be a number.";
  }

  if (data.feelsLike !== undefined && isNaN(data.feelsLike)) {
    errors.feelsLike = "Feels like must be a number.";
  }

  if (data.humidity !== undefined && (isNaN(data.humidity) || data.humidity < 0 || data.humidity > 100)) {
    errors.humidity = "Humidity must be a number between 0 and 100.";
  }

  if (data.wind !== undefined && isNaN(data.wind)) {
    errors.wind = "Wind speed must be a number.";
  }

  return errors;
};