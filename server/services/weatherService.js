export async function getWeatherData(latitude, longitude) {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${latitude}` +
      `&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();

    return {
      success: true,
      latitude,
      longitude,
      weather: data.current,
    };
  } catch (error) {
    console.error("Weather API Error:", error.message);

    return {
      success: false,
      error: error.message,
    };
  }
}