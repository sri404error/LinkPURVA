const CITY_COORDS = {
  guwahati: [26.1445, 91.7362], shillong: [25.5788, 91.8933],
  dibrugarh: [27.4728, 94.9120], tezpur: [26.6528, 92.7926],
  silchar: [24.8333, 92.7789], itanagar: [27.0844, 93.6053],
  bomdila: [27.2646, 92.4159], aizawl: [23.7271, 92.7176],
};

export async function getRoute(fromCity, toCity) {
  const from = CITY_COORDS[fromCity.toLowerCase()];
  const to = CITY_COORDS[toCity.toLowerCase()];
  if (!from || !to) return { success: false, error: "Unknown city" };

  const url = `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.routes?.length) return { success: false, error: "No route found" };

  const route = data.routes[0];
  return {
    success: true,
    distanceKm: Math.round(route.distance / 1000),
    durationMinutes: Math.round(route.duration / 60),
    geometry: route.geometry, // GeoJSON LineString for drawing on map
  };
}