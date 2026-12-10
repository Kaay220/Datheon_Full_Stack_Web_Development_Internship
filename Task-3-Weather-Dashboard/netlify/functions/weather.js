
exports.handler = async (event) => {
    const API_KEY = process.env.OPENWEATHER_API_KEY;

    const params = event.queryStringParameters || {};
    const city = params.city;
    const type = params.type || "weather";

    if (!API_KEY) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Weather API configuration is missing."
            })
        };
    }

    if (!city || !city.trim()) {
        return {
            statusCode: 400,
            body: JSON.stringify({
                message: "Please provide a city name."
            })
        };
    }

    if (!["weather", "forecast"].includes(type)) {
        return {
            statusCode: 400,
            body: JSON.stringify({
                message: "Invalid weather request."
            })
        };
    }

    try {
        const endpoint = type === "forecast"
            ? "forecast"
            : "weather";

        const url = new URL(
            `https://api.openweathermap.org/data/2.5/${endpoint}`
        );

        url.searchParams.set("q", city.trim());
        url.searchParams.set("appid", API_KEY);
        url.searchParams.set("units", "metric");

        const response = await fetch(url);

        const data = await response.json();

        console.log("OpenWeatherMap response:", response.status, data.message || "Request successful");

        return {
            statusCode: response.status,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        };

    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Unable to retrieve weather information."
            })
        };
    }
};
