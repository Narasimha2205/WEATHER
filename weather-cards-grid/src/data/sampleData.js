const sampleData = [
  {
    city: "New York",
    country: "US",
    temperature: 25,
    feelsLike: 27,
    condition: "Sunny",
    humidity: 60,
    wind: { speed: 10, unit: "km/h" },
    lastUpdated: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
  },
  {
    city: "London",
    country: "GB",
    temperature: 15,
    feelsLike: 14,
    condition: "Rainy",
    humidity: 80,
    wind: { speed: 15, unit: "km/h" },
    lastUpdated: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
  },
  {
    city: "Tokyo",
    country: "JP",
    temperature: 30,
    feelsLike: 32,
    condition: "Cloudy",
    humidity: 70,
    wind: { speed: 5, unit: "km/h" },
    lastUpdated: new Date(Date.now() - 1000 * 60 * 20), // 20 minutes ago
  },
];

export default sampleData;