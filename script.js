const apiKey = "d5a9757c4781dc506bb2ccb8f48fbaac";

function displayWeather(data) {
  const weatherDiv = document.getElementById("weatherResult");

  weatherDiv.innerHTML = `
    <h3>${data.name}</h3>
    <p>🌡️ Temperature: ${data.main.temp} °C</p>
    <p>☁️ Condition: ${data.weather[0].description}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
  `;
}

// Get weather by city name
function getWeatherByCity() {
  const city = document.getElementById("cityInput").value;

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => displayWeather(data))
    .catch(() => alert("City not found"));
}

// Get weather using user's location
function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => displayWeather(data));
    });
  } else {
    alert("Geolocation not supported");
  }
}
