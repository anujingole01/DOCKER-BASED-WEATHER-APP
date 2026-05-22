/* ==========================================================================
   SKYSYNC CONTROLLER (BEGINNER-FRIENDLY & ROBUST LOGIC)
   ========================================================================== */

// 1. Weather API Key Configuration
// NOTE TO DEVELOPERS: Replace this placeholder with your own OpenWeather API Key.
// You can get one for free at: https://home.openweathermap.org/users/sign_up
const API_KEY = "26dae333eeb614a1c3ed9048987e756e";

// 2. DOM Elements Selection
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const stateWelcome = document.getElementById("state-welcome");
const stateLoading = document.getElementById("state-loading");
const stateResults = document.getElementById("state-weather-results");
const stateApiGuide = document.getElementById("state-api-guide");
const stateError = document.getElementById("state-error");

const resTemp = document.getElementById("res-temp");
const resCondition = document.getElementById("res-condition");
const resCity = document.getElementById("res-city");
const resHumidity = document.getElementById("res-humidity");
const resWind = document.getElementById("res-wind");
const iconContainer = document.getElementById("weather-icon-container");

const errorTitle = document.getElementById("error-title");
const errorDesc = document.getElementById("error-desc");

// 3. State Management Helper
// Transitions between Welcome, Loading, Success, API Guide, and Error views.
function showState(activeState) {
  const states = [stateWelcome, stateLoading, stateResults, stateApiGuide, stateError];
  
  states.forEach(state => {
    if (state === activeState) {
      state.classList.remove("d-none");
    } else {
      state.classList.add("d-none");
    }
  });
}

// 4. Fetch Weather Data from API
async function getWeather(cityName) {
  // Input Validation
  const query = cityName || cityInput.value.trim();
  if (!query) {
    showError("Input Required", "Please enter a city name to search.");
    return;
  }

  // Developer API Key Check
  // If the developer hasn't replaced the placeholder, show the instructional guide in-app.
  if (API_KEY === "YOUR_API_KEY" || API_KEY.trim() === "") {
    showState(stateApiGuide);
    // Refresh Lucide icons to render the Key icon
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  // Transition to Loading State
  showState(stateLoading);

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    // Check for API Authorization issues (401 Unauthorized)
    if (response.status === 401) {
      showState(stateApiGuide);
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    // Check for Not Found errors (404)
    if (response.status === 404) {
      showError("City Not Found", `We couldn't locate "${query}". Please check the spelling and try again.`);
      return;
    }

    // Check for other HTTP failures
    if (!response.ok) {
      showError("Server Error", "The weather service returned an unexpected response. Please try again later.");
      return;
    }

    const data = await response.json();
    renderWeather(data);

  } catch (error) {
    console.error("Fetch error:", error);
    showError("Connection Failed", "Unable to reach the weather service. Check your internet connection.");
  }
}

// 5. Display Render Controller
// Sets up visual weather icons, temperature readings, and detailed stats
function renderWeather(data) {
  // Extract details
  const temp = Math.round(data.main.temp);
  const condition = data.weather[0].description;
  const mainCondition = data.weather[0].main.toLowerCase();
  const city = data.name;
  const country = data.sys.country;
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed;

  // Set text values
  resTemp.textContent = `${temp}°C`;
  resCondition.textContent = condition;
  resCity.textContent = `${city}, ${country}`;
  resHumidity.textContent = `${humidity}%`;
  resWind.textContent = `${windSpeed} m/s`;

  // Dynamic Weather Condition to Lucide Icon & Theme mapping
  let iconName = "sun";
  let themeClass = "icon-sunny";

  if (mainCondition.includes("clear")) {
    iconName = "sun";
    themeClass = "icon-sunny";
  } else if (mainCondition.includes("cloud")) {
    iconName = "cloud";
    themeClass = "icon-cloudy";
  } else if (mainCondition.includes("rain") || mainCondition.includes("drizzle")) {
    iconName = "cloud-rain";
    themeClass = "icon-rainy";
  } else if (mainCondition.includes("thunderstorm")) {
    iconName = "cloud-lightning";
    themeClass = "icon-stormy";
  } else if (mainCondition.includes("snow")) {
    iconName = "snowflake";
    themeClass = "icon-snowy";
  } else if (
    mainCondition.includes("mist") || 
    mainCondition.includes("fog") || 
    mainCondition.includes("haze") || 
    mainCondition.includes("smoke")
  ) {
    iconName = "cloud-fog";
    themeClass = "icon-misty";
  } else {
    iconName = "wind";
    themeClass = "icon-misty";
  }

  // Inject the Lucide icon markup
  iconContainer.innerHTML = `<i data-lucide="${iconName}" class="weather-main-icon ${themeClass}"></i>`;

  // Transition to results state and initialize Lucide icons
  showState(stateResults);
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// 6. Error State Trigger
function showError(title, description) {
  errorTitle.textContent = title;
  errorDesc.textContent = description;
  showState(stateError);
  if (window.lucide) window.lucide.createIcons();
}

// 7. Event Listeners Setup

// Search button click event
searchBtn.addEventListener("click", () => getWeather());

// Input field 'Enter' keypress event
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});

// Fast quick-search popular city chips
function searchPopular(cityName) {
  cityInput.value = cityName;
  getWeather(cityName);
}

// Reset application back to welcome screen
function resetApp() {
  cityInput.value = "";
  showState(stateWelcome);
  if (window.lucide) window.lucide.createIcons();
}

// 8. Bootstrap initialization
// Render icons upon initial page load
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
