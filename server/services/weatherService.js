export async function getWeatherData(latitude, longitude) {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${latitude}` +
      `&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch weather data from Open-Meteo");
    }

    const data = await response.json();

    return {
      success: true,
      weather: {
        temperature: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        wind_speed: data.current.wind_speed_10m,
        weather_code: data.current.weather_code,
        precipitation: data.current.precipitation,
        observed_at: data.current.time,
        source: "Open-Meteo",
        live: true,
      },
    };
  } catch (error) {
    console.error("Open-Meteo API Error:", error.message);

    return {
      success: false,
      error: error.message,
    };
  }
}