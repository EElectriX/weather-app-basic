async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const apiKey = 'c7b1b9d7f6474fa9a4f133221250508'; // Replace with your WeatherAPI key

  if (city === "") {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    const loc = data.location;
    const curr = data.current;

    const html = `
      <h3>${loc.name}, ${loc.region}, ${loc.country}</h3>
      <p>🕒 Local Time: ${loc.localtime}</p>
      <hr>
      <img src="https:${curr.condition.icon}" alt="${curr.condition.text}">
      <p>🌡 Temperature: ${curr.temp_c}°C (${curr.temp_f}°F)</p>
      <p>🤒 Feels Like: ${curr.feelslike_c}°C</p>
      <p>🌧 Condition: ${curr.condition.text}</p>
      <p>💧 Humidity: ${curr.humidity}%</p>
      <p>🌬 Wind: ${curr.wind_kph} km/h (${curr.wind_mph} mph) from ${curr.wind_dir} (${curr.wind_degree}°)</p>
      <p>🌀 Gusts: ${curr.gust_kph} km/h</p>
      <p>🌫 Visibility: ${curr.vis_km} km</p>
      <p>🌡 Pressure: ${curr.pressure_mb} mb (${curr.pressure_in} in)</p>
      <p>🧊 Dew Point: ${curr.dewpoint_c}°C</p>
      <p>🔥 Heat Index: ${curr.heatindex_c}°C</p>
      <p>🧊 Wind Chill: ${curr.windchill_c}°C</p>
      <p>🔆 UV Index: ${curr.uv}</p>
      <p>🌧 Precipitation: ${curr.precip_mm} mm</p>
      <p>🌙 Day/Night: ${curr.is_day ? "Day" : "Night"}</p>
      <p>🕒 Last Updated: ${curr.last_updated}</p>
    `;

    document.getElementById('weatherInfo').innerHTML = html;

  } catch (err) {
    document.getElementById('weatherInfo').innerHTML = `<p style="color: yellow;">${err.message}</p>`;
  }
}
