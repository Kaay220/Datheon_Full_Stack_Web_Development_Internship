// SELECT HTML ELEMENTS

// Search elements
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

// Loading and error elements
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

// Weather display elements
const weatherContainer = document.getElementById("weather-container");
const cityName = document.getElementById("city-name");
const currentDate = document.getElementById("current-date");
const weatherIcon = document.querySelector(".weather-icon img");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weather-description");
const weatherStatus = document.getElementById("weather-status");

// Weather telemetry elements
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const pressure = document.getElementById("pressure");

// Forecast element
const forecastContainer = document.getElementById("forecast-container");

// DISPLAY CURRENT DATE

function displayDate() {
    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    currentDate.textContent = today.toLocaleDateString(
        "en-US",
        options
    );
}

// SHOW LOADING SPINNER

function showLoading() {
    loading.classList.remove("hidden");
    weatherContainer.classList.add("hidden");
    errorMessage.classList.add("hidden");
}


// HIDE LOADING SPINNER

function hideLoading() {
    loading.classList.add("hidden");
}


// DISPLAY ERROR MESSAGE

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");

    weatherContainer.classList.add("hidden");
}

/* FETCH CURRENT WEATHER */

async function getCurrentWeather(city) {
    showLoading();

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        // CHECK FOR API ERRORS
        if (!response.ok) {
            throw new Error(data.message);
        }

        hideLoading();

        return data;

    } catch (error) {
        hideLoading();

        if (error.message === "city not found") {
            showError("City not found. Please enter a valid city.");
        } else {
            showError("Unable to retrieve weather data. Please check your connection or API key.");
        }

        return null;
    }
}

/* DISPLAY CURRENT WEATHER */

function displayCurrentWeather(data) {

    // CITY NAME
    cityName.textContent = `${data.name}, ${data.sys.country}`;

    // TEMPERATURE
    temperature.textContent = `${Math.round(data.main.temp)}°C`;

    // WEATHER DESCRIPTION
    weatherDescription.textContent = data.weather[0].description;

    // WEATHER ICON
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherIcon.alt = data.weather[0].description;

    // HUMIDITY
    humidity.textContent = `${data.main.humidity}%`;

    // WIND SPEED
    windSpeed.textContent = `${data.wind.speed} m/s`;

    // ATMOSPHERIC PRESSURE
    pressure.textContent = `${data.main.pressure} hPa`;

    // DISPLAY CURRENT DATE
    displayDate();

    // SHOW WEATHER CONTAINER
    weatherContainer.classList.remove("hidden");
}

/* CHANGE WEATHER BACKGROUND */

function updateWeatherBackground(data) {

    const weatherCondition = data.weather[0].main.toLowerCase();
    const iconCode = data.weather[0].icon;

    // REMOVE PREVIOUS WEATHER CLASSES
    document.body.classList.remove(
        "sunny",
        "rainy",
        "night"
    );

    // CHECK IF IT IS NIGHTTIME
    if (iconCode.includes("n")) {
        document.body.classList.add("night");
    }

    // CHECK FOR RAINY WEATHER
    else if (
        weatherCondition === "rain" ||
        weatherCondition === "drizzle" ||
        weatherCondition === "thunderstorm"
    ) {
        document.body.classList.add("rainy");
    }

    // CHECK FOR SUNNY WEATHER
    else {
        document.body.classList.add("sunny");
    }
}
/* UPDATE WEATHER STATUS */

function updateWeatherStatus(data) {
    const condition = data.weather[0].main.toLowerCase();
    const iconCode = data.weather[0].icon;

    if (iconCode.includes("n")) {
        weatherStatus.textContent = "Night";
    } 
    else if (condition === "clear") {
        weatherStatus.textContent = "Sunny";
    } 
    else if (condition === "clouds") {
        weatherStatus.textContent = "Cloudy";
    } 
    else if (
        condition === "rain" ||
        condition === "drizzle" ||
        condition === "thunderstorm"
    ) {
        weatherStatus.textContent = "Rainy";
    } 
    else if (condition === "snow") {
        weatherStatus.textContent = "Snowy";
    } 
    else {
        weatherStatus.textContent = "Overcast";
    }
}

/* FETCH FIVE-DAY FORECAST */

async function getForecast(city) {

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        // CHECK FOR API ERRORS
        if (!response.ok) {
            throw new Error(data.message);
        }

        return data;

    } catch (error) {
        console.error("Forecast error:", error);
        showError("Unable to load the five-day forecast.");

        return null;
    }
}

/* DISPLAY FIVE-DAY FORECAST */

function displayForecast(data) {

    // GROUP FORECAST DATA BY DATE
    const dailyForecast = {};

    data.list.forEach(function (item) {

        const date = item.dt_txt.split(" ")[0];

        const hour = Number(item.dt_txt.split(" ")[1].split(":")[0]);

        if (!dailyForecast[date]) {
            dailyForecast[date] = item;
        } else {
            const savedHour = Number(
                dailyForecast[date].dt_txt.split(" ")[1].split(":")[0]
            );

            if (Math.abs(hour - 12) < Math.abs(savedHour - 12)) {
                dailyForecast[date] = item;
            }
        }
    });

    // SELECT FIVE DAYS
    const forecastDays = Object.values(dailyForecast).slice(0, 5);

    // CREATE FORECAST CARDS USING MAP()
    forecastContainer.innerHTML = forecastDays.map(function (day) {

        const date = new Date(day.dt * 1000);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        return `
            <div class="forecast-card">
                <p class="forecast-day">${dayName}</p>

                <img
                    class="forecast-icon"
                    src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png"
                    alt="${day.weather[0].description}"
                >

                <p class="forecast-temp">
                    ${Math.round(day.main.temp)}°C
                </p>

                <p class="forecast-description">
                    ${day.weather[0].description}
                </p>
            </div>
        `;

    }).join("");
}

/* SEARCH AND DISPLAY WEATHER */

async function searchWeather(city) {

    // GET CURRENT WEATHER
    const weatherData = await getCurrentWeather(city);

    // STOP IF WEATHER REQUEST FAILED
    if (!weatherData) {
        return;
    }

    // DISPLAY CURRENT WEATHER
    displayCurrentWeather(weatherData);

    // UPDATE BACKGROUND
    updateWeatherBackground(weatherData);

   // UPDATE WEATHER STATUS
    updateWeatherStatus(weatherData);

    // UPDATE MAP LOCATION
    updateMapLocation(weatherData);
    
    // GET FIVE-DAY FORECAST
    const forecastData = await getForecast(city);

    // DISPLAY FORECAST IF AVAILABLE
    if (forecastData) {
        displayForecast(forecastData);
    }
}
/* RESET MAP TO GLOBAL VIEW */

function resetMapLocation() {

    // Return to the global map view
    map.setView([20, 0], 2);

    // Remove the previous city marker
    if (cityMarker) {
        map.removeLayer(cityMarker);
        cityMarker = null;
    }
}

/* HANDLE CITY SEARCH */

searchForm.addEventListener("submit", function (event) {

    /* RESET MAP WHEN SEARCH INPUT IS CLEARED */
   cityInput.addEventListener("input", function() {
       if (cityInput.value.trim() === "") {
           resetMapLocation();
        }
    });

    // PREVENT PAGE RELOAD
    event.preventDefault();

    // GET CITY NAME
    const city = cityInput.value.trim();

    // CHECK FOR EMPTY INPUT
    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    // SEARCH FOR WEATHER
    searchWeather(city);

});

/* INITIALISE INTERACTIVE MAP */

// CREATE THE MAP
const map = L.map("map").setView([20, 0], 2);

// LOAD DARK SATELLITE WORLD MAP

// SATELLITE IMAGERY
L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
        attribution: "Tiles &copy; Esri",
        maxZoom: 19
    }
).addTo(map);

// COUNTRY BORDERS AND GEOGRAPHICAL LABELS
L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    {
        attribution: "Labels &copy; Esri",
        maxZoom: 19
    }
).addTo(map);

// REFRESH MAP SIZE ON INITIAL LOAD
window.addEventListener("load", () => {
    setTimeout(() => {
        map.invalidateSize();
    }, 200);
});

// REFRESH MAP SIZE WHEN SCREEN RESIZES
window.addEventListener("resize", () => {
    map.invalidateSize();
});

// CREATE A VARIABLE FOR THE CITY MARKER
let cityMarker = null;

/* UPDATE MAP WHEN A CITY IS SEARCHED */
function updateMapLocation(data) {
    const latitude = data.coord.lat;
    const longitude = data.coord.lon;

    // Zoom into the searched city
    map.setView([latitude, longitude], 10);

    // Remove the previous marker
    if (cityMarker) {
        map.removeLayer(cityMarker);
    }

    // Add a marker for the new city
    cityMarker = L.marker([latitude, longitude]).addTo(map);

    // Display the city name
    cityMarker.bindPopup(
        `<strong>${data.name}, ${data.sys.country}</strong>`
    ).openPopup();
}