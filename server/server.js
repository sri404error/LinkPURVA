import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { getWeatherData } from "./services/weatherService.js";
import { calculateWeatherRisk } from "./services/riskService.js";
import { getTerrainRisk } from "./services/terrainService.js";
import {
  updateVehicleLocation,
  getAllVehicles,
} from "./services/vehicleService.js";
dotenv.config();
import { getRoute } from "./services/routeService.js";
import {
  getIncidents,
  addIncident,
  getSupplies,
  updateSupplyStock
} from "./services/dataStore.js";


const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.json({
    message: "LinkPurva backend is running!",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend connected successfully",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/weather", async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({
      success: false,
      message: "Please provide lat and lon",
    });
  }

  try {
    const weatherData = await getWeatherData(lat, lon);

    res.json(weatherData);
  } catch (error) {
    console.error("Weather API error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch weather data",
    });
  }
});


app.get("/api/risk", async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({
      success: false,
      message: "Please provide lat and lon",
    });
  }

  try {
    const weatherData = await getWeatherData(lat, lon);

    const riskData = calculateWeatherRisk(weatherData);

    res.json({
      success: true,
      weather: weatherData,
      risk: riskData,
    });
  } catch (error) {
    console.error("Risk calculation error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to calculate weather risk",
    });
  }
});


app.get("/api/terrain-risk", async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({
      success: false,
      message: "Please provide lat and lon",
    });
  }

  try {
    const result = await getTerrainRisk(lat, lon);

    res.json(result);
  } catch (error) {
    console.error("Terrain risk error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to calculate terrain risk",
    });
  }
});


// ===============================
// VEHICLE TRACKING
// ===============================

app.post("/api/vehicles/:id/location", (req, res) => {
  const vehicle = updateVehicleLocation(req.params.id, req.body);

  res.json({
    success: true,
    vehicle,
  });
});

app.get("/api/vehicles", (req, res) => {
  res.json({
    success: true,
    vehicles: getAllVehicles(),
  });
});

app.get("/api/route", async (req, res) => {
  const { from, to } = req.query;

  if (!from || !to) {
    return res.status(400).json({
      success: false,
      message: "Provide from and to",
    });
  }

  try {
    const result = await getRoute(from, to);
    res.json(result);
  } catch (error) {
    console.error("Route error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to calculate route",
    });
  }
});



app.get("/api/supplies", (req, res) => {
  res.json({
    success: true,
    supplies: getSupplies()
  });
});

app.patch("/api/supplies", (req, res) => {
  const { name, stock } = req.body;

  res.json({
    success: true,
    supplies: updateSupplyStock(name, stock)
  });
});

app.get("/api/incidents", (req, res) => {
  try {
    const incidents = getIncidents();

    res.json({
      success: true,
      incidents,
    });
  } catch (error) {
    console.error("Error fetching incidents:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch incidents",
    });
  }
});


app.post("/api/incidents", (req, res) => {
  try {
    const savedIncident = addIncident(req.body);

    res.status(201).json({
      success: true,
      incident: savedIncident,
    });
  } catch (error) {
    console.error("Error saving incident:", error);

    res.status(500).json({
      success: false,
      message: "Unable to save incident",
    });
  }
});
// ===============================
// START SERVER
// ===============================

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
