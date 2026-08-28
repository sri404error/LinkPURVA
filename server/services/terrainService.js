export async function getTerrainRisk(latitude, longitude) {
  try {
    const lat = Number(latitude);
    const lon = Number(longitude);

    if (Number.isNaN(lat) || Number.isNaN(lon)) {
      return { success: false, error: "Invalid lat/lon" };
    }

    const offset = 0.01; // ~1.1km
    const points = [
      [lat, lon],
      [lat + offset, lon],
      [lat - offset, lon],
      [lat, lon + offset],
      [lat, lon - offset],
    ];
    const latStr = points.map(p => p[0]).join(",");
    const lonStr = points.map(p => p[1]).join(",");

    const elevRes = await fetch(
      `https://api.open-meteo.com/v1/elevation?latitude=${latStr}&longitude=${lonStr}`
    );
    const elevData = await elevRes.json();
    const elevations = elevData.elevation || [];

    if (elevations.length < 2) {
      // API didn't return the expected 5 points — fall back safely instead of -Infinity
      console.error("Elevation API returned unexpected data:", elevData);
    }

    const centerElev = elevations[0] ?? 0;
    const diffs = elevations.slice(1).map(e => Math.abs(e - centerElev));
    const maxDiff = diffs.length > 0 ? Math.max(...diffs) : 0;
    const slopeScore = Math.min(100, Math.round((maxDiff / 150) * 100));

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&hourly=precipitation,visibility&past_days=3&forecast_days=1`
    );
    const weatherData = await weatherRes.json();
    const pastPrecip = (weatherData.hourly?.precipitation || []).reduce((a, b) => a + (b || 0), 0);
    const rainScore = Math.min(100, Math.round(pastPrecip * 2));

    const visibilityArr = weatherData.hourly?.visibility || [];
    const currentVisibility = visibilityArr[visibilityArr.length - 1] ?? 10000;
    const visibilityScore = currentVisibility < 1000 ? 60 : currentVisibility < 4000 ? 30 : 0;

    const landslideScore = Math.min(100, Math.round(slopeScore * 0.5 + rainScore * 0.5));
    const landslideLevel = landslideScore >= 70 ? "HIGH" : landslideScore >= 40 ? "MODERATE" : "LOW";

    const roadConditionScore = Math.max(0, 100 - Math.round(rainScore * 0.6 + visibilityScore));

    return {
      success: true,
      landslide: {
        score: landslideScore,
        level: landslideLevel,
        slopeScore,
        rain72hMm: Math.round(pastPrecip * 10) / 10,
      },
      roadCondition: {
        score: roadConditionScore,
        visibilityMeters: currentVisibility,
      },
    };
  } catch (error) {
    console.error("Terrain risk error:", error.message);
    return { success: false, error: error.message };
  }
}