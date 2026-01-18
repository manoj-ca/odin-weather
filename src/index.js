import "./styles.css";
import { weatherdata } from "./weather.js";

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const weatherDisplay = document.getElementById("weather-display");
const loadingState = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const errorText = document.getElementById("error-text");
const welcomeScreen = document.getElementById("welcome-screen");
const unitCheckbox = document.getElementById("unit-checkbox");

// UI Elements for Current Weather
const locationName = document.getElementById("location-name");
const weatherDescription = document.getElementById("weather-description");
const currentTemp = document.getElementById("current-temp");
const currentUnitLabel = document.querySelector(".temp-display .unit");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const uvIndex = document.getElementById("uv-index");
const forecastContainer = document.getElementById("forecast-container");

let currentUnit = "metric"; // metric (C) or us (F)
let lastLocation = "";

async function handleSearch(e) {
    e.preventDefault();
    const location = searchInput.value.trim();
    if (!location) return;

    lastLocation = location;
    await fetchAndRender();
}

async function handleUnitToggle() {
    currentUnit = unitCheckbox.checked ? "us" : "metric";
    if (lastLocation) {
        await fetchAndRender();
    }
}

async function fetchAndRender() {
    showLoading();
    try {
        const data = await weatherdata(lastLocation, currentUnit);
        renderWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

function showLoading() {
    loadingState.classList.remove("hidden");
    weatherDisplay.classList.add("hidden");
    errorMessage.classList.add("hidden");
    welcomeScreen.classList.add("hidden");
}

function showError(message) {
    loadingState.classList.add("hidden");
    weatherDisplay.classList.add("hidden");
    errorMessage.classList.remove("hidden");
    welcomeScreen.classList.add("hidden");
    errorText.textContent = message || "Something went wrong. Please try again.";
}

function renderWeather(data) {
    loadingState.classList.add("hidden");
    errorMessage.classList.add("hidden");
    welcomeScreen.classList.add("hidden");
    weatherDisplay.classList.remove("hidden");

    const tempSymbol = currentUnit === "metric" ? "°C" : "°F";
    const speedUnit = currentUnit === "metric" ? "km/h" : "mph";

    // Main Info
    locationName.textContent = data.resolvedAddress;
    weatherDescription.textContent = data.currentConditions.conditions;
    currentTemp.textContent = Math.round(data.currentConditions.temp);
    currentUnitLabel.innerHTML = tempSymbol;

    // Details
    feelsLike.innerHTML = `${Math.round(data.currentConditions.feelslike)}${tempSymbol}`;
    humidity.textContent = `${Math.round(data.currentConditions.humidity)}%`;
    windSpeed.textContent = `${data.currentConditions.windspeed} ${speedUnit}`;
    uvIndex.textContent = data.currentConditions.uvindex;

    // Forecast
    renderForecast(data.days.slice(1, 8), tempSymbol); // Next 7 days
}

function renderForecast(days, tempSymbol) {
    forecastContainer.innerHTML = "";
    days.forEach(day => {
        const date = new Date(day.datetime);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

        const forecastItem = document.createElement("div");
        forecastItem.className = "forecast-item";
        forecastItem.innerHTML = `
      <span class="forecast-day">${dayName}</span>
      <span class="forecast-temp">${Math.round(day.temp)}${tempSymbol}</span>
      <span class="forecast-desc" style="font-size: 0.75rem; color: var(--text-muted); text-align: center;">${day.conditions}</span>
    `;
        forecastContainer.appendChild(forecastItem);
    });
}

searchForm.addEventListener("submit", handleSearch);
unitCheckbox.addEventListener("change", handleUnitToggle);
