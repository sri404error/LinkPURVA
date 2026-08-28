export function calculateWeatherRisk(weatherResponse) {
  const weather = weatherResponse?.weather || weatherResponse;
  let score = 0;
  const reasons = [];

  const precipitation = Number(weather?.precipitation ?? 0);
  const windSpeed = Number(weather?.wind_speed ?? 0);
  const humidity = Number(weather?.humidity ?? 0);
  const weatherCode = Number(weather?.weather_code ?? 0);

  if (precipitation >= 10) {
    score += 50;
    reasons.push("Heavy rainfall may cause road disruptions and delays.");
  } else if (precipitation >= 3) {
    score += 30;
    reasons.push("Moderate rainfall may affect road conditions.");
  } else if (precipitation > 0) {
    score += 15;
    reasons.push("Light rainfall may slightly affect travel conditions.");
  }

  if (windSpeed >= 40) {
    score += 30;
    reasons.push("Strong winds may affect vehicle movement and road safety.");
  } else if (windSpeed >= 20) {
    score += 15;
    reasons.push("Moderate winds may affect travel conditions.");
  }

  if (humidity >= 95) {
    score += 5;
    reasons.push("Very high humidity may indicate unstable weather conditions.");
  }

  if ([95, 96, 99].includes(weatherCode)) {
    score += 40;
    reasons.push("Thunderstorm conditions detected.");
  } else if ([80, 81, 82, 61, 63, 65].includes(weatherCode)) {
    score += 25;
    reasons.push("Rain conditions detected.");
  }

  score = Math.min(score, 100);
  let level = "LOW";
  if (score >= 70) level = "HIGH";
  else if (score >= 40) level = "MODERATE";

  if (reasons.length === 0) reasons.push("Current weather conditions present low disruption risk.");

  return { score, level, reasons, analyzedAt: new Date().toISOString() };
}