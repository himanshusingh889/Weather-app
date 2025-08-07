const apiKey = '49139a5d5c35dece51c2866f8c1aa230'; 

document.getElementById('getWeather').addEventListener('click', () => {
  const location = document.getElementById('location').value.trim();
  if (location) {
    fetchWeather(location);
  } else {
    alert('Please enter a location');
  }
});

function fetchWeather(location) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === 200) {
        displayWeather(data);
      } else {
        alert('Location not found');
      }
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
      alert('An error occurred while fetching weather data');
    });
}

function displayWeather(data) {
  document.getElementById('locationName').textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById('temperature').textContent = `Temperature: ${data.main.temp}°C`;
  document.getElementById('description').textContent = `Condition: ${data.weather[0].description}`;
  document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
  document.getElementById('windSpeed').textContent = `Wind Speed: ${data.wind.speed} m/s`;
  document.getElementById('weatherInfo').style.display = 'block';
}
