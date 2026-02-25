const apiKey = "dc2c9af6c5395113c3f72d4c1fa782e6";

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherContainer = document.getElementById("weather-container");
const loading = document.getElementById("loading");
const errorMsg = document.getElementById("error");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    getWeather(city);
});

async function getWeather(city) {

    if (city === "") {
        errorMsg.textContent = "Please enter a city name.";
        weatherContainer.innerHTML = "";
        return;
    }

    try {
        loading.style.display = "block";
        errorMsg.textContent = "";
        weatherContainer.innerHTML = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {
        errorMsg.textContent = error.message;
    } finally {
        loading.style.display = "none";
    }
}

function displayWeather(data) {
    weatherContainer.innerHTML = `
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
    `;
}