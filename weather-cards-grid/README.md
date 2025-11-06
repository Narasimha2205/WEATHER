# Weather Cards Grid

This project is a simple React application that allows users to manually enter weather details and displays them as elegant cards in a responsive grid layout. The application stores the weather cards locally, ensuring that they persist even after a page refresh.

## Features

- Enter weather details including City, Country, Temperature, Feels Like, Condition, Humidity, and Wind.
- Add weather cards to the grid.
- Remove individual weather cards.
- Clear all weather cards with a confirmation step.
- Responsive design that adapts to different screen sizes.
- Local storage persistence for weather cards.

## Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd weather-cards-grid
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` (or the port specified in the terminal) to view the application.

## Project Structure

```
weather-cards-grid
├── public
│   └── index.html
├── src
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── App.css
│   ├── components
│   │   ├── WeatherForm.jsx
│   │   ├── WeatherCard.jsx
│   │   └── CardsGrid.jsx
│   ├── hooks
│   │   └── useLocalStorage.js
│   ├── utils
│   │   └── validators.js
│   └── data
│       └── sampleData.js
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request with your changes.

## License

This project is open-source and available under the [MIT License](LICENSE).