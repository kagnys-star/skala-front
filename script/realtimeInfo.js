import { fetchWeather, fetchLocationByIP } from "./weatherAPI.js";

const citySelect = document.getElementById("city-select");
const weatherBox = document.getElementById("weather-box");
const currentLocation = document.getElementById("current-location");

async function showCurrentLocation() {
  try {
    const location = await fetchLocationByIP();
    currentLocation.innerHTML =
      location.city + " " + location.region;
  } catch (error) {
    currentLocation.innerHTML = "위치를 확인할 수 없어요 😥";
  }
}

showCurrentLocation();

function renderCoords(cityName, lat, lon) {
  return (
    "<p><strong>" + cityName + "</strong><br>" +
    "위도: " + lat + ", 경도: " + lon + "</p>"
  );
}

citySelect.addEventListener("change", async function () {
  const value = citySelect.value;

  if (value === "none") {
    weatherBox.innerHTML = "<p>도시를 선택하면 좌표가 표시됩니다.</p>";
    return;
  }

  const cityName = citySelect.options[citySelect.selectedIndex].text;
  const parts = value.split(",");
  const lat = parts[0];
  const lon = parts[1];

  weatherBox.innerHTML = renderCoords(cityName, lat, lon) + "<p>로딩 중... ⏳</p>";

  try {
    const weather = await fetchWeather(lat, lon);

    weatherBox.innerHTML =
      renderCoords(cityName, lat, lon) +
      "<p>🌡️ 온도: " + weather.temperature_2m + "°C</p>" +
      "<p>💧 습도: " + weather.relative_humidity_2m + "%</p>";
  } catch (error) {
    weatherBox.innerHTML =
      renderCoords(cityName, lat, lon) +
      "<p>⚠️ 날씨 정보를 불러오지 못했습니다.</p>";
  }
});
