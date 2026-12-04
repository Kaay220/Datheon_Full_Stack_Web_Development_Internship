# Task 3 - Weather Dashboard

A responsive, real-time weather dashboard that allows users to search for cities around the world and view current weather conditions, atmospheric data, and a five-day weather forecast.

## Features

- Global city search.
- Real-time weather information.
- Current temperature and weather conditions.
- Dynamic weather icons and backgrounds.
- Humidity, wind speed, and atmospheric pressure.
- Five-day weather forecast.
- Interactive geographical map using Leaflet.js.
- Loading indicator while fetching weather data.
- Error handling for invalid cities and network failures.
- Responsive layout for mobile, tablet, and desktop screens.

## Technologies & Tools Used

- HTML5
- CSS3 (flexbox)
- JavaScript (ES6+)
- OpenWeatherMap API
- Fetch API
- Async / Await
- Leaflet.js
- Font Awesome

## API Used

[OpenWeatherMap API](https://openweathermap.org/api)

The application uses OpenWeatherMap to retrieve current weather conditions and five-day forecast data.

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Kaay220/Datheon_Full_Stack_Web_Development_Internship.git
```

2. Navigate to the project directory:

```bash
cd Datheon_Full_Stack_Web_Development_Internship/Task-3-Weather-Dashboard
```

3. Create an account at OpenWeatherMap and generate an API key.

4. Create a `config.js` file in the project folder and add:

```javascript
const API_KEY = "YOUR_API_KEY";
```

5. Ensure `config.js` is included in `.gitignore` so your API key is not uploaded to GitHub.

6. Open the project using Visual Studio Code and run it with Live Server.

## Project Structure

```text
Task-3-Weather-Dashboard/
│
├── index.html
├── style.css
├── script.js
├── config.js
├── favicon.svg
└── README.md
```

## Learning Outcomes

This project demonstrates practical experience with:

- Fetch API and external data integration.
- Asynchronous JavaScript using async/await.
- Error handling using try/catch.
- DOM manipulation and event handling.
- JavaScript array methods, including map().
- CSS Flexbox and responsive web design.
- Interactive maps using Leaflet.js.

## Live Demo

## Author

**Gift Egbunine**

Software Developer

## Internship

Built as part of the *Datheon Full Stack Web Development Internship* - Task 3.