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
- CSS3 (Flexbox)
- JavaScript (ES6+)
- OpenWeatherMap API
- Netlify Functions (serverless backend)
- Fetch API
- Async / Await
- Leaflet.js
- Font Awesome

## API Used

[OpenWeatherMap API](https://openweathermap.org/api)

The application uses OpenWeatherMap to retrieve current weather conditions and five-day forecast data.

API requests are handled through a Netlify serverless function to keep the API key out of the frontend source code.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Kaay220/Datheon_Full_Stack_Web_Development_Internship.git
```

### 2. Navigate to the project directory

```bash
cd Datheon_Full_Stack_Web_Development_Internship/Task-3-Weather-Dashboard
```

### 3. Configure the OpenWeatherMap API key

- Create an account at [OpenWeatherMap](https://openweathermap.org/api).
- Generate an API key.
- Create a `.env` file in the project folder.
- Add your API key:

```env
OPENWEATHER_API_KEY=your_actual_api_key
```

The `.env` file is excluded from Git to protect the API key.

The `.env.example` file provides a template for the required environment variable.

### 4. Deployment on Netlify

1. Push the project to GitHub.
2. Connect the GitHub repository to Netlify.
3. Set the base directory to `Task-3-Weather-Dashboard`.
4. Set the publish directory to `.`.
5. Add the environment variable `OPENWEATHER_API_KEY` in Netlify site settings.
6. Deploy the website.

Netlify automatically builds and deploys the project whenever changes are pushed to the connected GitHub repository.
## Project Structure

```text
Task-3-Weather-Dashboard/
│
├── netlify/
│   └── functions/
│       └── weather.js
│
├── .env.example
├── netlify.toml
├── index.html
├── style.css
├── script.js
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
- Serverless backend development using Netlify Functions.
- Environment variable management and API key protection.

## Live Demo

https://task-3-weather-dashboard.netlify.app/

## Author

**Gift Egbunine**

Software Developer

## Internship

Built as part of the *Datheon Full Stack Web Development Internship* - Task 3.