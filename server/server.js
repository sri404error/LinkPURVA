import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { getWeatherData } from "./services/weatherService.js";
import { calculateWeatherRisk } from "./services/riskService.js";
dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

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

  const weatherData = await getWeatherData(lat, lon);

  res.json(weatherData);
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

app.listen(PORT, () => {
  console.log(`LinkPurva backend running at http://localhost:${PORT}`);
});