require("dotenv").config();
const axios = require("axios");

// Get city from command line
const city = process.argv[2];

if (!city) {
  console.log("Please provide a city name.");
  console.log('Example: node index.js "London"');
  process.exit(1);
}

const API_KEY = process.env.API_KEY;

async function getWeather(cityName) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

    const response = await axios.get(url);

    const temperature = response.data.main.temp;
    const description = response.data.weather[0].description;

    console.log(`Weather in ${cityName}: ${temperature}°C, ${description}`);
  } catch (error) {
    if (error.response) {
      if (error.response.status === 404) {
        console.log("City not found.");
      } else if (error.response.status === 401) {
        console.log("Invalid or inactive API key.");
      } else {
        console.log("Error:", error.response.data.message);
      }
    } else {
      console.log("Failed to fetch weather data.");
    }
  }
}

getWeather(city);
// CLI Weather App using OpenWeather API
