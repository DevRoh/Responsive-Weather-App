# Weather App

A simple and responsive weather application built with **HTML, CSS, and JavaScript**, that fetches live weather data using the [OpenWeatherMap API](https://openweathermap.org/).

## Features
- Get current weather for your location using Geolocation.
- Search weather by city name.
- Displays temperature, humidity, wind speed, and cloudiness.
- Fully responsive design (works on desktop, tablet, and mobile).
- Clean UI with modern fonts and gradient background.

## Tech Stack
- **HTML5** – Structure of the app  
- **CSS3** – Styling and responsive layout  
- **JavaScript (ES6)** – Fetch API, DOM manipulation  
- **OpenWeatherMap API** – Weather data  

## Deployment
You can try the live demo here:  
[Live Weather App](link)

*(Replace the link above with your actual GitHub Pages / Netlify / Vercel deployment link)*

## Screenshots

### Example – Mumbai Weather
![Weather App Screenshot](./Images/image.png)

---

## How It Works
1. On load, the app asks for location access.  
   - If allowed → shows your weather.  
   - If denied → you can search manually.  
2. Displays:  
   - City name & country flag  
   - Weather condition (clear, haze, clouds, etc.)  
   - Temperature (°C)  
   - Wind speed, humidity, cloud cover in cards  

---

## Installation & Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/DevRoh/weather-app.git
   cd weather-app 
Open the project in VS Code (or any editor).

Get your API key from OpenWeatherMap.

Add the API key in script.js:

```js
    const API_KEY = "your_api_key_here";
```
Open index.html in your browser, or use Live Server extension in VS Code.

