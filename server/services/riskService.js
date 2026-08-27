export function calculateWeatherRisk(weather) {
  let score = 0;
  const reasons = [];

  const rain = weather.rain || 0;
  const precipitation = weather.precipitation || 0;
  const windSpeed = weather.wind_speed_10m || 0;
  const humidity = weather.relative_humidity_2m || 0;

  // Rain risk
  if (rain >= 10 || precipitation >= 10) {
    score += 50;
    reasons.push("Heavy rainfall may cause road disruptions and delays.");
  } else if (rain >= 3 || precipitation >= 3) {
    score += 30;
    reasons.push("Moderate rainfall may affect road conditions.");
  } else if (rain > 0 || precipitation > 0) {
    score += 15;
    reasons.push("Light rainfall may slightly affect travel conditions.");
  }

  // Wind risk
  if (windSpeed >= 40) {
    score += 30;
    reasons.push("Strong winds may affect vehicle movement and road safety.");
  } else if (windSpeed >= 20) {
    score += 15;
    reasons.push("Moderate winds may affect travel conditions.");
  }

  // Very high humidity
  if (humidity >= 95) {
    score += 5;
    reasons.push("Very high humidity may indicate unstable weather conditions.");
  }

  // Weather condition codes
  const weatherCode = weather.weather_code;

  if ([95, 96, 99].includes(weatherCode)) {
    score += 40;
    reasons.push("Thunderstorm conditions detected.");
  } else if ([80, 81, 82].includes(weatherCode)) {
    score += 25;
    reasons.push("Rain showers detected.");
  } else if ([61, 63, 65].includes(weatherCode)) {
    score += 25;
    reasons.push("Rain conditions detected.");
  }

  score = Math.min(score, 100);

  let level = "LOW";

  if (score >= 70) {
    level = "HIGH";
  } else if (score >= 40) {
    level = "MODERATE";
  }

  if (reasons.length === 0) {
    reasons.push("Current weather conditions present low disruption risk.");
  }

  return {
    score,
    level,
    reasons,
    analyzedAt: new Date().toISOString(),
  };
}