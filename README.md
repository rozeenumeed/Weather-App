# 🌦️ Weather App

A simple Weather App built using **HTML, CSS, and JavaScript** that allows users to search for weather information by city name or get weather data based on their current location.

## 🚀 Features

- Search weather by city name
- Get weather using current location
- Real-time weather data using OpenWeather API
- Displays:
  - Temperature
  - Weather condition
  - Wind speed
  - City name
  - Current date & time
- Dynamic background images based on weather conditions
- Weather data saved in Local Storage
- Search history stored in Local Storage
- Enter key support for quick search

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- OpenWeather API
- Local Storage
- Geolocation API

## 📂 Project Structure

```txt
Weather-App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🔑 API Used

OpenWeather API

```txt
https://openweathermap.org/api
```

Example Request:

```javascript
https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric
```

## 🌟 Weather Backgrounds

The application automatically changes the background image according to weather conditions:

- ☀️ Clear
- ☁️ Clouds
- 🌧️ Rain
- 🌦️ Drizzle
- ⛈️ Thunderstorm
- ❄️ Snow
- 🌫️ Mist / Fog
- 🌁 Haze

## 💾 Local Storage

The app stores:

- Last searched city
- Temperature
- Weather condition
- Wind speed
- Search history

This allows weather information to remain available after refreshing the page.

## 📸 Screenshots

Add screenshots of your application here.

## 🎯 Future Improvements

- 5-Day Weather Forecast
- Humidity Information
- Weather Icons
- Dark Mode
- Temperature Unit Conversion (°C / °F)
- Better Error Handling

## 👩‍💻 Author

Rozeen

Built as a JavaScript practice project to learn:

- Fetch API
- Promises
- DOM Manipulation
- Local Storage
- Geolocation API
- API Integration
