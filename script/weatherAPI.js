export async function fetchWeather(lat, lon) {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
    "&longitude=" + lon +
    "&current=temperature_2m,relative_humidity_2m";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("날씨 정보를 가져오지 못했습니다.");
  }

  const data = await response.json();
  return data.current;
}

export async function fetchLocationByIP() {
  const response = await fetch("https://ipapi.co/json/");

  if (!response.ok) {
    throw new Error("위치 정보를 가져오지 못했습니다.");
  }

  return await response.json();
}
