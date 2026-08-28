const vehicles = new Map();

export function updateVehicleLocation(id, data) {
  vehicles.set(id, {
    id,
    lat: Number(data.lat),
    lon: Number(data.lon),
    routeFrom: data.routeFrom || "Unknown",
    routeTo: data.routeTo || "Unknown",
    cargo: data.cargo || "General",
    status: data.status || "onRoute",
    updatedAt: new Date().toISOString(),
  });
  return vehicles.get(id);
}

export function getAllVehicles() {
  return Array.from(vehicles.values());
}