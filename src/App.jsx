import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./App.css";

function App() {
  const { t, i18n } = useTranslation();

  const [activePage, setActivePage] = useState("Dashboard");
  const [liveVehicles, setLiveVehicles] = useState([]);
  const [liveRoute, setLiveRoute] = useState(null);

  useEffect(() => {
  const pollVehicles = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/vehicles");

      if (!res.ok) {
        throw new Error("Vehicle API failed");
      }

      const data = await res.json();

      setLiveVehicles(data.vehicles || []);
    } catch (e) {
      console.error("Vehicle tracking error:", e);
    }
  };

  pollVehicles();

  const interval = setInterval(pollVehicles, 8000);

  return () => clearInterval(interval);
}, []);
  // ============================================================
  // AI RISK
  // ============================================================

  const [rainfall, setRainfall] = useState(45);
  const [roadCondition, setRoadCondition] = useState(30);
  const [weatherRisk, setWeatherRisk] = useState(25);
  const [landslideRisk, setLandslideRisk] = useState(20);

  const [liveWeather, setLiveWeather] = useState(null);
  const [liveRisk, setLiveRisk] = useState(null);
  const [loadingLiveData, setLoadingLiveData] = useState(true);
  const [liveDataError, setLiveDataError] = useState(null);

  useEffect(() => {
    const fetchLiveData = async () => {
      try {
        setLoadingLiveData(true);
        setLiveDataError(null);

        const lat = 26.1445;
        const lon = 91.7362;

        const weatherResponse = await fetch(
          `http://localhost:5000/api/weather?lat=${lat}&lon=${lon}`
        );

        if (!weatherResponse.ok) {
          throw new Error("Weather API failed");
        }

        const weatherResult = await weatherResponse.json();

        const riskResponse = await fetch(
          `http://localhost:5000/api/risk?lat=${lat}&lon=${lon}`
        );

        if (!riskResponse.ok) {
          throw new Error("Risk API failed");
        }

        const riskResult = await riskResponse.json();

        setLiveWeather(weatherResult);
        setLiveRisk(riskResult);

        // Your weather API returns: { success, weather: { success, weather: {...} } }
        const weather = weatherResult?.weather?.weather || weatherResult?.weather;
        const backendRisk = riskResult?.risk || riskResult;

        if (weather) {
          const rain = Number(weather.precipitation ?? weather.rain ?? 0);
          setRainfall(Math.min(100, Math.round(rain * 20)));

          const weatherCode = Number(weather.weather_code ?? 0);
          let calculatedWeatherRisk = 10;

          if (weatherCode >= 95) {
            calculatedWeatherRisk = 90;
          } else if (weatherCode >= 80) {
            calculatedWeatherRisk = 75;
          } else if (weatherCode >= 61) {
            calculatedWeatherRisk = 65;
          } else if (weatherCode >= 51) {
            calculatedWeatherRisk = 45;
          } else if (weatherCode >= 3) {
            calculatedWeatherRisk = 25;
          }

          setWeatherRisk(calculatedWeatherRisk);
        }

        // ==========================================
// TERRAIN RISK
// ==========================================

const terrainResponse = await fetch(
  `http://localhost:5000/api/terrain-risk?lat=${lat}&lon=${lon}`
);

if (!terrainResponse.ok) {
  throw new Error("Terrain API failed");
}

const terrainResult = await terrainResponse.json();

if (terrainResult?.success) {
  setLandslideRisk(
    Number(terrainResult.landslide?.score) || 0
  );

  setRoadCondition(
    Number(terrainResult.roadCondition?.score) || 0
  );
}

        console.log("LIVE WEATHER:", weatherResult);
        console.log("LIVE RISK:", riskResult);
        console.log("TERRAIN RISK:", terrainResult); 
      } catch (error) {
        console.error("Live data error:", error);
        setLiveDataError(error.message);
      } finally {
        setLoadingLiveData(false);
      }
    };

    fetchLiveData();
  }, []);

  const backendRiskScore = liveRisk?.risk?.score ?? liveRisk?.score;

  const calculatedRiskScore = Math.min(
    100,
    Math.round(
      rainfall * 0.3 +
        roadCondition * 0.3 +
        weatherRisk * 0.2 +
        landslideRisk * 0.2
    )
  );

  const riskScore = calculatedRiskScore;

  const backendRiskLevel = liveRisk?.risk?.level ?? liveRisk?.level;

  const riskLevel =
    backendRiskLevel === "LOW"
      ? t("lowRisk")
      : backendRiskLevel === "MEDIUM"
        ? t("mediumRisk")
        : backendRiskLevel === "HIGH"
          ? t("highRisk")
          : riskScore < 35
            ? t("lowRisk")
            : riskScore < 65
              ? t("mediumRisk")
              : t("highRisk");

  const riskColor =
    riskScore < 35
      ? "#35c79b"
      : riskScore < 65
        ? "#d4953c"
        : "#d95d5d";

  // ============================================================
  // ROUTE PLANNER
  // ============================================================

  const [source, setSource] = useState("Guwahati");
  const [destination, setDestination] = useState("Shillong");
  const [cargoType, setCargoType] = useState(
    "Medicines & Medical Supplies"
  );
  const [priority, setPriority] = useState("Normal");
  const [routeGenerated, setRouteGenerated] = useState(false);

  const generateRoute = async () => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/route?from=${source}&to=${destination}`
    );

    const data = await res.json();

    if (data.success) {
      setLiveRoute(data);
    } else {
      console.error(data.error || "Route generation failed");
      setLiveRoute(null);
    }

    setRouteGenerated(true);
  } catch (error) {
    console.error("Route API error:", error);
    setLiveRoute(null);
    setRouteGenerated(true);
  }
};

  // ============================================================
  // INCIDENTS
  // ============================================================

  const [incidentFilter, setIncidentFilter] = useState("All");
  const [showIncidentForm, setShowIncidentForm] = useState(false);

  const [incidents, setIncidents] = useState([]);
useEffect(() => {
  const fetchIncidents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/incidents");

      if (!res.ok) {
        throw new Error("Incidents API failed");
      }

      const data = await res.json();
      setIncidents(data.incidents || []);
    } catch (error) {
      console.error("Incident loading error:", error);
    }
  };

  fetchIncidents();
}, []);
  const [newIncident, setNewIncident] = useState({
    type: "Road Blockage",
    location: "",
    severity: "Normal",
    description: "",
  });

const reportIncident = async () => {
  if (!newIncident.location || !newIncident.description) {
    alert("Please enter the location and description.");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/incidents", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newIncident),
    });

    if (!res.ok) {
      throw new Error("Failed to save incident");
    }

    const data = await res.json();

    setIncidents((previous) => [
      data.incident,
      ...previous,
    ]);

    setNewIncident({
      type: "Road Blockage",
      location: "",
      severity: "Normal",
      description: "",
    });

    setShowIncidentForm(false);
  } catch (error) {
    console.error("Incident submission error:", error);
    alert("Unable to save incident.");
  }
};

  // ============================================================
  // FIELD REPORTS
  // ============================================================

  const [fieldReports, setFieldReports] = useState([]);

  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [incidentType, setIncidentType] = useState("Road Blocked");
  const [severity, setSeverity] = useState("Low");
  const [location, setLocation] = useState("");
  const [reportDescription, setReportDescription] = useState("");

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude.toFixed(5);
        const longitude = position.coords.longitude.toFixed(5);

        setLocation(`${latitude}, ${longitude}`);
      },
      () => {
        alert("Unable to retrieve your current location.");
      }
    );
  };

  const submitFieldReport = (event) => {
    event.preventDefault();

    if (!location) {
      alert("Please capture the location before submitting.");
      return;
    }

    if (!reportDescription.trim()) {
      alert("Please enter an incident description.");
      return;
    }

    const report = {
      id: Date.now(),
      type: incidentType,
      severity,
      location,
      description: reportDescription.trim(),
      time: "Just now",
    };

    setFieldReports((previous) => [report, ...previous]);
    setReportSubmitted(true);
  };

  const getTranslatedIncidentType = (type) => {
    const translations = {
      "Road Blockage": t("roadBlockage"),
      "Road Blocked": t("roadBlocked"),
      Landslide: t("landslide"),
      "Heavy Rainfall": t("heavyRainfallIncident"),
      Flooding: t("flooding"),
      "Road Damage": t("roadDamage"),
      "Bridge Damage": t("bridgeDamage"),
      "Heavy Traffic": t("heavyTraffic"),
      "Vehicle Breakdown": t("vehicleBreakdown"),
      "Supply Shortage": t("supplyShortage"),
      Other: t("otherIncident"),
      "Route Condition": t("routeCondition"),
    };

    return translations[type] || type;
  };

  const getTranslatedSeverity = (value) => {
    const translations = {
      Low: t("severityLow"),
      Medium: t("severityMedium"),
      High: t("severityHigh"),
      Critical: t("severityCritical"),
      Normal: t("normal"),
      Emergency: t("emergencyPriority"),
    };

    return translations[value] || value;
  };

  // ============================================================
  // SUPPLIES
  // ============================================================

  const [supplies] = useState([
    {
      name: "Medicines & Medical Supplies",
      category: "Medical",
      stock: 82,
    },
    {
      name: "Food & Essential Supplies",
      category: "Food",
      stock: 68,
    },
    {
      name: "Emergency Relief Materials",
      category: "Emergency",
      stock: 91,
    },
    {
      name: "Agricultural Supplies",
      category: "Agricultural",
      stock: 57,
    },
    {
      name: "Construction Materials",
      category: "Construction",
      stock: 43,
    },
  ]);

  // ============================================================
  // NAVIGATION
  // ============================================================

  const menuItems = [
    ["◈", "Dashboard", t("dashboard")],
    ["⌁", "AI Risk", t("aiRisk")],
    ["⌖", "Route Planner", t("routePlanner")],
    ["◉", "Vehicle Tracking", t("vehicleTracking")],
    ["⚠", "Incidents", t("incidents")],
    ["▣", "Supplies", t("supplies")],
    ["📍", "Field Reports", t("fieldReports")],
  ];

  const pageTitle = {
    Dashboard: t("dashboard"),
    "AI Risk": t("aiRisk"),
    "Route Planner": t("routePlanner"),
    "Vehicle Tracking": t("vehicleTracking"),
    Incidents: t("incidents"),
    Supplies: t("supplies"),
    "Field Reports": t("fieldReports"),
  };

  return (
    <div className="app">
      {/* ======================================================
          SIDEBAR
      ====================================================== */}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">L</div>

          <div>
            <h1>LINKPURVA</h1>
            <span>{t("smartLogistics")}</span>
          </div>
        </div>

        <nav className="navigation">
          {menuItems.map(([icon, value, label]) => (
            <button
              key={value}
              className={`nav-item ${activePage === value ? "active" : ""
                }`}
              onClick={() => setActivePage(value)}
            >
              <span className="nav-icon">{icon}</span>
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="status">
            <span className="status-dot"></span>
            {t("systemOnline")}
          </div>
        </div>
      </aside>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="main">
        {/* TOPBAR */}

        <header className="topbar">
          <div>
            <div className="eyebrow">{t("northEastIndia")}</div>

            <h2>{pageTitle[activePage] || activePage}</h2>
          </div>

          <div className="top-actions">
            <select
              className="language-selector"
              value={i18n.language?.startsWith("hi") ? "hi" : "en"}
              onChange={(event) =>
                i18n.changeLanguage(event.target.value)
              }
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
            </select>

            <button className="notification">◔</button>

            <div className="profile">
              <div className="avatar">LP</div>

              <div>
                <strong>{t("operations")}</strong>
                <span>{t("controlCentre")}</span>
              </div>
            </div>
          </div>
        </header>

        {/* ======================================================
            DASHBOARD
        ====================================================== */}

        {activePage === "Dashboard" && (
          <>
            <section className="welcome">
              <div>
                <h3>{t("welcomeTitle")}</h3>
                <p>{t("welcomeText")}</p>
              </div>

              <div className="live-badge">
                <span></span>
                {t("liveMonitoring")}
              </div>
            </section>

            {/* DASHBOARD STATS */}

            <section className="stats">
              <div className="stat-card">
                <span>{t("activeVehicles")}</span>
                <strong>24</strong>
                <small>{t("thisWeek")}</small>
              </div>

              <div className="stat-card">
                <span>{t("activeRoutes")}</span>
                <strong>18</strong>
                <small>{t("optimizedByAI")}</small>
              </div>

              <div className="stat-card warning">
                <span>{t("atRisk")}</span>
                <strong>05</strong>
                <small>{t("requiresAttention")}</small>
              </div>

              <div className="stat-card danger">
                <span>{t("incidentsLabel")}</span>
                <strong>{2 + fieldReports.length}</strong>
                <small>{t("last24Hours")}</small>
              </div>
            </section>

            {/* MAP + AI RISK */}

            <section className="dashboard-grid">
              <section className="panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      {t("accessibilityMap")}
                    </div>

                    <h3>{t("regionalNetwork")}</h3>
                  </div>
                </div>

                <div className="real-map">
                  <iframe
                    title={t("northEastIndiaMap")}
                    src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C21.5%2C97.5%2C29.5&layer=mapnik"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />
                </div>
              </section>

              <section className="panel ai-panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      {t("aiRiskAnalysis")}
                    </div>

                    <h3>{t("regionalRisk")}</h3>
                  </div>

                  <div className="ai-icon">⌁</div>
                </div>

                <div className="risk-score">
                  <div className="score-circle">
                    <strong>{riskScore}</strong>
                    <span>{t("riskScore")}</span>
                  </div>

                  <div>
                    <div className="risk-title">{riskLevel}</div>

                    <p>{t("riskBasedOn")}</p>
                  </div>
                </div>

                <div className="recommendation">
                  <span>{t("aiRecommendation")}</span>

                  <p>{t("recommendationText")}</p>

                  <button
                    onClick={() => setActivePage("AI Risk")}
                  >
                    {t("viewFullAnalysis")}
                  </button>
                </div>
              </section>
            </section>

            {/* LOWER DASHBOARD */}

            <section className="lower-grid">
              <section className="panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      {t("liveUpdates")}
                    </div>

                    <h3>{t("recentIncidents")}</h3>
                  </div>

                  <button
                    className="view-button"
                    onClick={() => setActivePage("Incidents")}
                  >
                    {t("viewAll")}
                  </button>
                </div>

                {fieldReports.slice(0, 3).map((report) => (
                  <div className="incident" key={report.id}>
                    <div
                      className={`incident-icon ${report.severity === "Critical" ||
                        report.severity === "High"
                        ? "red-icon"
                        : report.severity === "Medium"
                          ? "orange-icon"
                          : "blue-icon"
                        }`}
                    >
                      {report.severity === "Critical" ||
                        report.severity === "High"
                        ? "!"
                        : report.severity === "Medium"
                          ? "⚠"
                          : "i"}
                    </div>

                    <div>
                      <strong>
                        {getTranslatedIncidentType(report.type)}
                      </strong>

                      <span>{report.location}</span>
                    </div>

                    <time>{report.time}</time>
                  </div>
                ))}

                <div className="incident">
                  <div className="incident-icon red-icon">!</div>

                  <div>
                    <strong>{t("roadDisruption")}</strong>
                    <span>{t("nh15Dibrugarh")}</span>
                  </div>

                  <time>
                    12 {t("minAgo")}
                  </time>
                </div>

                <div className="incident">
                  <div className="incident-icon orange-icon">
                    ⚠
                  </div>

                  <div>
                    <strong>{t("heavyRainfall")}</strong>
                    <span>
                      {t("meghalayaLogisticsCorridor")}
                    </span>
                  </div>

                  <time>
                    34 {t("minAgo")}
                  </time>
                </div>

                <div className="incident">
                  <div className="incident-icon blue-icon">i</div>

                  <div>
                    <strong>
                      {t("routeConditionsUpdated")}
                    </strong>

                    <span>{t("guwahatiShillong")}</span>
                  </div>

                  <time>
                    1 {t("hourAgo")}
                  </time>
                </div>
              </section>

              {/* SUPPLY AVAILABILITY */}

              <section className="panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      {t("resourceStatus")}
                    </div>

                    <h3>{t("supplyAvailability")}</h3>
                  </div>
                </div>

                <div className="supply-row">
                  <div>
                    <strong>{t("medical")}</strong>
                    <span>{t("regionalStock")}</span>
                  </div>

                  <div className="progress">
                    <span style={{ width: "82%" }}></span>
                  </div>

                  <strong>82%</strong>
                </div>

                <div className="supply-row">
                  <div>
                    <strong>{t("food")}</strong>
                    <span>{t("regionalStock")}</span>
                  </div>

                  <div className="progress">
                    <span style={{ width: "68%" }}></span>
                  </div>

                  <strong>68%</strong>
                </div>

                <div className="supply-row">
                  <div>
                    <strong>{t("emergency")}</strong>
                    <span>{t("regionalStock")}</span>
                  </div>

                  <div className="progress">
                    <span style={{ width: "91%" }}></span>
                  </div>

                  <strong>91%</strong>
                </div>
              </section>
            </section>
          </>
        )}

        {/* ======================================================
            AI RISK
        ====================================================== */}

        {activePage === "AI Risk" && (
          <section className="risk-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">
                  {t("aiRiskAnalysisPage")}
                </div>

                <h3>{t("logisticsRiskIntelligence")}</h3>

                <p>{t("riskPageDescription")}</p>
              </div>

              <div className="ai-large-icon">⌁</div>
            </div>

            <div className="risk-dashboard">
              <section className="panel big-risk-card">
                <div className="panel-label">
                  {t("currentRiskAssessment")}
                </div>

                <div className="big-risk-content">
                  <div
                    className="big-score-circle"
                    style={{
                      borderColor: riskColor,
                    }}
                  >
                    <strong>{riskScore}</strong>

                    <span>{t("outOf100")}</span>
                  </div>

                  <div>
                    <div
                      className="big-risk-level"
                      style={{
                        color: riskColor,
                      }}
                    >
                      {riskLevel}
                    </div>

                    <h4>{t("regionalLogisticsAssessment")}</h4>

                    <p>
                      {t("regionalAssessmentDescription")}
                    </p>
                  </div>
                </div>

                <div className="risk-bar-container">
                  <div className="risk-bar">
                    <span
                      style={{
                        width: `${riskScore}%`,
                        background: riskColor,
                      }}
                    ></span>
                  </div>

                  <div className="risk-scale">
                    <span>{t("lowRisk")}</span>
                    <span>{t("mediumRisk")}</span>
                    <span>{t("highRisk")}</span>
                  </div>
                </div>
              </section>

              <section className="panel recommendation-card">
  <div className="panel-label">
    {t("aiRecommendation")}
  </div>

  <div className="recommendation-big-icon">
    ✦
  </div>

  <h3>
    {riskScore < 35
      ? t("routesAreStable")
      : riskScore < 65
        ? t("monitorConditions")
        : t("considerAlternateRoutes")}
  </h3>

  {/* LIVE AI ANALYSIS */}
  {liveRisk?.risk?.reasons?.length > 0 && (
    <div
      style={{
        marginBottom: "12px",
        padding: "10px",
        background: "#0c1216",
        border: "1px solid #263137",
        borderRadius: "8px",
        fontSize: "11px",
      }}
    >
      <strong>Live AI Analysis</strong>

      <p style={{ marginTop: "6px" }}>
        {liveRisk.risk.reasons[0]}
      </p>
    </div>
  )}

  <p>{t("aiRecommendationText")}</p>

  <button
    className="primary-button"
    onClick={() =>
      setActivePage("Route Planner")
    }
  >
    {t("openRoutePlanner")}
  </button>
 </section>
            </div>

            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("liveRiskFactors")}
                  </div>

                  <h3>{t("riskParameters")}</h3>
                </div>

                <div className="monitoring-badge">
                  ● {t("liveMonitoring")}
                </div>
              </div>

              {(liveWeather?.weather?.weather || liveWeather?.weather) && (
                <div
                  style={{
                    marginBottom: "16px",
                    padding: "14px",
                    background: "#0c1216",
                    border: "1px solid #263137",
                    borderRadius: "10px",
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: "12px",
                  }}
                >
                  {(() => {
                    const weather =
                      liveWeather?.weather?.weather || liveWeather?.weather;

                    return (
                      <>
                        <div>
                          <small>Temperature</small>
                          <strong style={{ display: "block", marginTop: "5px" }}>
                            {weather?.temperature ?? "--"}°C
                          </strong>
                        </div>
                        <div>
                          <small>Humidity</small>
                          <strong style={{ display: "block", marginTop: "5px" }}>
                            {weather?.humidity ?? "--"}%
                          </strong>
                        </div>
                        <div>
                          <small>Rainfall</small>
                          <strong style={{ display: "block", marginTop: "5px" }}>
                            {weather?.precipitation ?? weather?.rain ?? 0} mm
                          </strong>
                        </div>
                        <div>
                          <small>Wind Speed</small>
                          <strong style={{ display: "block", marginTop: "5px" }}>
                            {weather?.wind_speed ?? "--"} km/h
                          </strong>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {loadingLiveData && (
                <p style={{ fontSize: "11px", color: "#718087" }}>
                  Loading live weather and AI risk data...
                </p>
              )}

              {liveDataError && (
                <p style={{ fontSize: "11px", color: "#e56b6b" }}>
                  Live data error: {liveDataError}
                </p>
              )}

              <div className="factor-grid">
                <div className="factor">
                  <div className="factor-top">
                    <span>{t("rainfall")}</span>
                    <strong>{rainfall}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={rainfall}
                    onChange={(event) =>
                      setRainfall(Number(event.target.value))
                    }
                  />

                  <small>{t("rainfallDescription")}</small>
                </div>

                <div className="factor">
                  <div className="factor-top">
                    <span>{t("roadCondition")}</span>
                    <strong>{roadCondition}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={roadCondition}
                    onChange={(event) =>
                      setRoadCondition(
                        Number(event.target.value)
                      )
                    }
                  />

                  <small>
                    {t("roadConditionDescription")}
                  </small>
                </div>

                <div className="factor">
                  <div className="factor-top">
                    <span>{t("weatherRisk")}</span>
                    <strong>{weatherRisk}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={weatherRisk}
                    onChange={(event) =>
                      setWeatherRisk(
                        Number(event.target.value)
                      )
                    }
                  />

                  <small>
                    {t("weatherRiskDescription")}
                  </small>
                </div>

                <div className="factor">
                  <div className="factor-top">
                    <span>{t("landslideRisk")}</span>
                    <strong>{landslideRisk}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={landslideRisk}
                    onChange={(event) =>
                      setLandslideRisk(
                        Number(event.target.value)
                      )
                    }
                  />

                  <small>
                    {t("landslideRiskDescription")}
                  </small>
                </div>
              </div>
            </section>

            <section className="risk-explanation">
              <div>
                <div className="panel-label">
                  {t("howAiModelWorks")}
                </div>

                <h3>{t("multiFactorLogisticsRisk")}</h3>

                <p>{t("riskModelDescription")}</p>
              </div>

              <div className="formula">
                <span>{t("simplifiedRiskModel")}</span>

                <strong>{t("riskFormula")}</strong>

                <small>{t("currentVersionWorkflow")}</small>
              </div>
            </section>
          </section>
        )}

        {/* ======================================================
            ROUTE PLANNER
        ====================================================== */}

        {activePage === "Route Planner" && (
          <section className="route-page">
            <div className="route-header">
              <div>
                <div className="eyebrow">
                  {t("routeOptimization")}
                </div>

                <h3>{t("routePlanner")}</h3>

                <p>{t("routePlannerDescription")}</p>
              </div>

              <div className="route-ai-icon">⌖</div>
            </div>

            <div className="route-layout">
              <section className="panel route-form">
                <div className="panel-label">
                  {t("planARoute")}
                </div>

                <h3>{t("journeyDetails")}</h3>

                <label>{t("startLocation")}</label>

                <select
                  value={source}
                  onChange={(event) =>
                    setSource(event.target.value)
                  }
                >
                  <option value="Guwahati">
                    {t("guwahati")}
                  </option>

                  <option value="Dibrugarh">
                    {t("dibrugarh")}
                  </option>

                  <option value="Tezpur">
                    {t("tezpur")}
                  </option>

                  <option value="Silchar">
                    {t("silchar")}
                  </option>
                </select>

                <label>{t("destination")}</label>

                <select
                  value={destination}
                  onChange={(event) =>
                    setDestination(event.target.value)
                  }
                >
                  <option value="Shillong">
                    {t("shillong")}
                  </option>

                  <option value="Itanagar">
                    {t("itanagar")}
                  </option>

                  <option value="Bomdila">
                    {t("bomdila")}
                  </option>

                  <option value="Aizawl">
                    {t("aizawl")}
                  </option>
                </select>

                <label>{t("cargoSupplyType")}</label>

                <select
                  value={cargoType}
                  onChange={(event) =>
                    setCargoType(event.target.value)
                  }
                >
                  <option value="Medicines & Medical Supplies">
                    {t("medicinesMedicalSupplies")}
                  </option>

                  <option value="Food & Essential Supplies">
                    {t("foodEssentialSupplies")}
                  </option>

                  <option value="Emergency Relief Materials">
                    {t("emergencyReliefMaterials")}
                  </option>

                  <option value="Agricultural Supplies">
                    {t("agriculturalSupplies")}
                  </option>

                  <option value="Construction Materials">
                    {t("constructionMaterials")}
                  </option>
                </select>

                <label>{t("deliveryPriority")}</label>

                <select
                  value={priority}
                  onChange={(event) =>
                    setPriority(event.target.value)
                  }
                >
                  <option value="Normal">
                    {t("normal")}
                  </option>

                  <option value="High">
                    {t("high")}
                  </option>

                  <option value="Emergency">
                    {t("emergencyPriority")}
                  </option>
                </select>

                <button
                  className="generate-button"
                  onClick={generateRoute}
                >
                  {t("generateAiRoutes")}
                </button>

                <div className="planner-note">
                  <span>✦</span>

                  <p>{t("aiRouteNote")}</p>
                </div>
              </section>

              <section className="panel route-results">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      {t("routeComparison")}
                    </div>

                    <h3>{t("aiRecommendations")}</h3>
                  </div>

                  {routeGenerated && (
                    <div className="route-ready">
                      {t("routesReady")}
                    </div>
                  )}
                </div>

                {!routeGenerated ? (
                  <div className="empty-route">
                    <div>⌖</div>

                    <h3>{t("readyToPlanRoute")}</h3>

                    <p>{t("routeEmptyDescription")}</p>
                  </div>
                ) : (
                  <>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(2, 1fr)",
                        gap: "10px",
                        marginBottom: "14px",
                      }}
                    >
                      <div
                        style={{
                          padding: "12px",
                          background: "#0c1216",
                          border: "1px solid #263137",
                          borderRadius: "8px",
                        }}
                      >
                        <span
                          style={{
                            display: "block",
                            color: "#718087",
                            fontSize: "8px",
                          }}
                        >
                          {t("cargoSupply")}
                        </span>

                        <strong
                          style={{
                            display: "block",
                            marginTop: "5px",
                            fontSize: "10px",
                          }}
                        >
                          {cargoType ===
                            "Medicines & Medical Supplies" &&
                            t("medicinesMedicalSupplies")}

                          {cargoType ===
                            "Food & Essential Supplies" &&
                            t("foodEssentialSupplies")}

                          {cargoType ===
                            "Emergency Relief Materials" &&
                            t("emergencyReliefMaterials")}

                          {cargoType ===
                            "Agricultural Supplies" &&
                            t("agriculturalSupplies")}

                          {cargoType ===
                            "Construction Materials" &&
                            t("constructionMaterials")}
                        </strong>
                      </div>

                      <div
                        style={{
                          padding: "12px",
                          background: "#0c1216",
                          border: "1px solid #263137",
                          borderRadius: "8px",
                        }}
                      >
                        <span
                          style={{
                            display: "block",
                            color: "#718087",
                            fontSize: "8px",
                          }}
                        >
                          {t("deliveryPriority")}
                        </span>

                        <strong
                          style={{
                            display: "block",
                            marginTop: "5px",
                            fontSize: "10px",
                            color:
                              priority === "Emergency"
                                ? "#e56b6b"
                                : priority === "High"
                                  ? "#e5a24d"
                                  : "#35c7b3",
                          }}
                        >
                          {priority === "Normal" &&
                            t("normal")}

                          {priority === "High" &&
                            t("high")}

                          {priority === "Emergency" &&
                            t("emergencyPriority")}
                        </strong>
                      </div>
                    </div>

                    {/* RECOMMENDED ROUTE */}

                    <div className="route-option recommended">
                      <div className="route-option-top">
                        <div>
                          <div className="recommended-badge">
                            {t("recommended")}
                          </div>

                          <h3>
                            {t(
                              source.toLowerCase()
                            )}{" "}
                            →{" "}
                            {t(
                              destination.toLowerCase()
                            )}
                          </h3>
                        </div>

                        <div className="route-risk-low">
                          {t("lowRisk")}
                        </div>
                      </div>

                      <div className="route-details">
                        <div>
                          <span>{t("distance")}</span>
                          <strong>{liveRoute?.distanceKm ?? "--"} km</strong>
                        </div>

                        <div>
                          <span>{t("estimatedTime")}</span>
                          <strong>
                           {liveRoute
                             ? `${Math.floor(liveRoute.durationMinutes / 60)}h ${liveRoute.durationMinutes % 60}m`
                             : "--"}
                          </strong>
                        </div>
                        <div>
                          <span>{t("aiScore")}</span>
                          <strong>92/100</strong>
                        </div>
                      </div>

                      <p>
                        {t("recommendedFor")}{" "}
                        <strong>
                          {priority === "Normal" &&
                            t("normal")}

                          {priority === "High" &&
                            t("high")}

                          {priority === "Emergency" &&
                            t("emergencyPriority")}
                        </strong>{" "}
                        {t("deliveryOf")}{" "}
                        <strong>
                          {cargoType ===
                            "Medicines & Medical Supplies" &&
                            t("medicinesMedicalSupplies")}

                          {cargoType ===
                            "Food & Essential Supplies" &&
                            t("foodEssentialSupplies")}

                          {cargoType ===
                            "Emergency Relief Materials" &&
                            t("emergencyReliefMaterials")}

                          {cargoType ===
                            "Agricultural Supplies" &&
                            t("agriculturalSupplies")}

                          {cargoType ===
                            "Construction Materials" &&
                            t("constructionMaterials")}
                        </strong>{" "}
                        {t("recommendedRouteReason")}
                      </p>
                    </div>

                    {/* ALTERNATE ROUTE */}

                    <div className="route-option">
                      <div className="route-option-top">
                        <div>
                          <div className="alternate-badge">
                            {t("alternate")}
                          </div>

                          <h3>
                            {t("alternateRegionalCorridor")}
                          </h3>
                        </div>

                        <div className="route-risk-medium">
                          {t("moderateRisk")}
                        </div>
                      </div>

                      <div className="route-details">
                        <div>
                          <span>{t("distance")}</span>
                          <strong>126 km</strong>
                        </div>

                        <div>
                          <span>{t("estimatedTime")}</span>
                          <strong>3h 15m</strong>
                        </div>

                        <div>
                          <span>{t("aiScore")}</span>
                          <strong>71/100</strong>
                        </div>
                      </div>

                      <p>
                        {t("alternateRouteDescription")}
                      </p>
                    </div>

                    {/* AI INSIGHT */}

                    <div className="ai-route-explanation">
                      <span>{t("aiRouteInsight")}</span>

                      <p>{t("aiRouteInsightText")}</p>
                    </div>
                  </>
                )}
              </section>
            </div>

            {routeGenerated && (
              <section className="panel route-map-panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      {t("liveMap")}
                    </div>

                    <h3>{t("routeVisualization")}</h3>
                  </div>
                </div>

                <div className="route-map">
                  <iframe
                    title={t("routeVisualization")}
                    src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C21.5%2C97.5%2C29.5&layer=mapnik"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />

                  <div className="route-map-legend">
                    <span>
                      <i className="route-green"></i>
                      {t("recommendedRoute")}
                    </span>

                    <span>
                      <i className="route-orange"></i>
                      {t("alternateRoute")}
                    </span>
                  </div>
                </div>
              </section>
            )}
          </section>
        )}

        {/* ======================================================
            VEHICLE TRACKING
        ====================================================== */}

        {activePage === "Vehicle Tracking" && (
          <section className="risk-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">
                  {t("liveVehicleMonitoring")}
                </div>

                <h3>{t("vehicleTracking")}</h3>

                <p>{t("vehicleTrackingDescription")}</p>
              </div>

              <div className="ai-large-icon">◉</div>
            </div>

            <section className="stats">
              <div className="stat-card">
                <span>{t("activeVehicles")}</span>
                <strong>24</strong>
                <small>{t("currentlyMoving")}</small>
              </div>

              <div className="stat-card">
                <span>{t("onRoute")}</span>
                <strong>18</strong>
                <small>{t("liveJourneys")}</small>
              </div>

              <div className="stat-card warning">
                <span>{t("delayed")}</span>
                <strong>04</strong>
                <small>{t("needsAttention")}</small>
              </div>

              <div className="stat-card danger">
                <span>{t("atRisk")}</span>
                <strong>02</strong>
                <small>{t("requiresMonitoring")}</small>
              </div>
            </section>

            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("liveVehicleStatus")}
                  </div>

                  <h3>{t("activeFleet")}</h3>
                </div>

                <div className="monitoring-badge">
                  {t("liveTracking")}
                </div>
                </div>
              <div
                style={{
                  display: "grid",
                  gap: "10px",
                }}
              >
                {liveVehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "100px 1.5fr 1fr 110px",
                      gap: "15px",
                      alignItems: "center",
                      padding: "16px",
                      background: "#0c1216",
                      border: "1px solid #20292f",
                      borderRadius: "10px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          color: "#35c7b3",
                          fontWeight: "800",
                          fontSize: "12px",
                        }}
                      >
                        🚚 {vehicle.id}
                      </div>

                      <span
                        style={{
                          display: "block",
                          color: "#718087",
                          fontSize: "9px",
                          marginTop: "4px",
                        }}
                      >
                        {t("vehicle")}
                      </span>
                    </div>

                    <div>
                      <strong
                        style={{
                          display: "block",
                          fontSize: "11px",
                        }}
                      >
                        {t(vehicle.routeFrom)} →{" "}
                        {t(vehicle.routeTo)}
                      </strong>

                      <span
                        style={{
                          display: "block",
                          color: "#718087",
                          fontSize: "9px",
                          marginTop: "4px",
                        }}
                      >
                        {t(vehicle.cargo)}
                      </span>
                    </div>

                    <div>
                      <span
                        style={{
                          display: "block",
                          color: "#718087",
                          fontSize: "9px",
                        }}
                      >
                        {t("currentLocation")}
                      </span>

                      <strong
                        style={{
                          display: "block",
                          fontSize: "10px",
                          marginTop: "4px",
                        }}
                      >
                        {Number(vehicle.lat).toFixed(4)},{" "}
                        {Number(vehicle.lon).toFixed(4)}
                      </strong>
                    </div>

                    <div>
                      <span
                        style={{
                          display: "block",
                          color:
                            vehicle.status === "atRisk"
                              ? "#e56b6b"
                              : vehicle.status === "delayed"
                                ? "#e5a24d"
                                : "#35c7a7",
                          fontSize: "9px",
                          fontWeight: "800",
                        }}
                      >
                        ● {t(vehicle.status)}
                      </span>

                      <span
                        style={{
                          display: "block",
                          color: "#68777e",
                          fontSize: "8px",
                          marginTop: "4px",
                        }}
                      >
                        {t("updated")}{" "}
                        {t("minutesAgo", {
                          count: new Date(vehicle.updatedAt).toLocaleTimeString(),
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel route-map-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("vehicleLocationMap")}
                  </div>

                  <h3>{t("fleetOverview")}</h3>
                </div>
              </div>

              <div className="route-map">
                <iframe
                  title={t("vehicleTracking")}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C21.5%2C97.5%2C29.5&layer=mapnik"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                />

                <div className="route-map-legend">
                  <span>
                    <i className="route-green"></i>
                    {t("active")}
                  </span>

                  <span>
                    <i className="route-orange"></i>
                    {t("routeDelayed")}
                  </span>

                  <span>
                    <i
                      style={{
                        display: "inline-block",
                        width: "24px",
                        height: "4px",
                        borderRadius: "10px",
                        background: "#df6262",
                      }}
                    ></i>
                    {t("routeAtRisk")}
                  </span>
                </div>
              </div>
            </section>
          </section>
        )}

        {/* ======================================================
            FIELD REPORTS
        ====================================================== */}

        {activePage === "Field Reports" && (
          <section className="field-report-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">
                  {t("fieldIntelligence")}
                </div>

                <h3>{t("reportFieldIncident")}</h3>

                <p>{t("fieldIncidentDescription")}</p>
              </div>

              <div className="ai-large-icon">📍</div>
            </div>

            <section className="panel field-report-panel">
              {!reportSubmitted ? (
                <form onSubmit={submitFieldReport}>
                  <div className="field-report-grid">
                    <div className="form-group">
                      <label>{t("incidentType")}</label>

                      <select
                        value={incidentType}
                        onChange={(event) =>
                          setIncidentType(
                            event.target.value
                          )
                        }
                      >
                        <option value="Road Blocked">
                          {t("roadBlocked")}
                        </option>

                        <option value="Landslide">
                          {t("landslide")}
                        </option>

                        <option value="Flooding">
                          {t("flooding")}
                        </option>

                        <option value="Road Damage">
                          {t("roadDamage")}
                        </option>

                        <option value="Bridge Damage">
                          {t("bridgeDamage")}
                        </option>

                        <option value="Heavy Traffic">
                          {t("heavyTraffic")}
                        </option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>{t("severity")}</label>

                      <select
                        value={severity}
                        onChange={(event) =>
                          setSeverity(event.target.value)
                        }
                      >
                        <option value="Low">
                          {t("severityLow")}
                        </option>

                        <option value="Medium">
                          {t("severityMedium")}
                        </option>

                        <option value="High">
                          {t("severityHigh")}
                        </option>

                        <option value="Critical">
                          {t("severityCritical")}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>{t("liveGpsLocation")}</label>

                    <div className="location-box">
                      <span>
                        {location ||
                          t("locationNotCaptured")}
                      </span>

                      <button
                        type="button"
                        className="location-button"
                        onClick={getCurrentLocation}
                      >
                        {t("getCurrentLocation")}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>{t("incidentDescription")}</label>

                    <textarea
                      value={reportDescription}
                      onChange={(event) =>
                        setReportDescription(
                          event.target.value
                        )
                      }
                      placeholder={t(
                        "incidentDescriptionPlaceholder"
                      )}
                      rows="5"
                    />
                  </div>

                  <div className="field-report-note">
                    <strong>{t("liveFieldReporting")}</strong>

                    <p>
                      {t("liveFieldReportingDescription")}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="generate-button"
                  >
                    {t("submitFieldReport")}
                  </button>
                </form>
              ) : (
                <div className="report-success">
                  <div>✓</div>

                  <h3>{t("fieldReportSubmitted")}</h3>

                  <p>
                    {t("fieldReportSubmittedDescription")}
                  </p>

                  <div className="report-summary">
                    <span>
                      {t("type")}:{" "}
                      {getTranslatedIncidentType(
                        incidentType
                      )}
                    </span>

                    <span>
                      {t("severity")}:{" "}
                      {getTranslatedSeverity(severity)}
                    </span>

                    <span>
                      {t("location")}: {location}
                    </span>
                  </div>

                  <button
                    className="primary-button"
                    onClick={() => {
                      setReportSubmitted(false);
                      setReportDescription("");
                      setLocation("");
                      setIncidentType("Road Blocked");
                      setSeverity("Low");
                    }}
                  >
                    {t("createAnotherReport")}
                  </button>
                </div>
              )}
            </section>

            {fieldReports.length > 0 && (
              <section className="panel field-history-panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      {t("reportHistory")}
                    </div>

                    <h3>{t("recentFieldReports")}</h3>
                  </div>

                  <div className="history-actions">
                    <div className="monitoring-badge">
                      ● {fieldReports.length}{" "}
                      {fieldReports.length !== 1
                        ? t("reports")
                        : t("report")}
                    </div>

                    <button
                      className="clear-history-button"
                      onClick={() => {
                        const confirmed = window.confirm(
                          t("clearHistoryConfirmation")
                        );

                        if (confirmed) {
                          setFieldReports([]);
                        }
                      }}
                    >
                      {t("clearHistory")}
                    </button>
                  </div>
                </div>

                <div className="field-history-list">
                  {fieldReports.map((report) => (
                    <div
                      className="field-history-card"
                      key={report.id}
                    >
                      <div className="history-icon">
                        {report.type === "Landslide"
                          ? "⛰"
                          : report.type === "Flooding"
                            ? "≋"
                            : report.type ===
                              "Bridge Damage"
                              ? "⚠"
                              : "!"}
                      </div>

                      <div className="history-main">
                        <div className="history-top">
                          <div>
                            <strong>
                              {getTranslatedIncidentType(
                                report.type
                              )}
                            </strong>

                            <span>{report.time}</span>
                          </div>

                          <div
                            className={`severity-badge ${report.severity.toLowerCase()}`}
                          >
                            {getTranslatedSeverity(
                              report.severity
                            )}
                          </div>
                        </div>

                        <p>{report.description}</p>

                        <div className="history-location">
                          📍 {report.location}
                        </div>

                        <button
                          className="delete-report-button"
                          onClick={() => {
                            setFieldReports(
                              (previousReports) =>
                                previousReports.filter(
                                  (item) =>
                                    item.id !== report.id
                                )
                            );
                          }}
                        >
                          {t("deleteReport")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </section>
        )}

        {/* ======================================================
            INCIDENTS
        ====================================================== */}

        {activePage === "Incidents" && (
          <section className="risk-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">
                  {t("liveIncidentMonitoring")}
                </div>

                <h3>{t("incidentCentre")}</h3>

                <p>{t("incidentCentreDescription")}</p>
              </div>

              <div className="ai-large-icon">⚠</div>
            </div>

            {/* INCIDENT STATS */}

            <section className="stats">
              <div className="stat-card">
                <span>{t("totalReports")}</span>

                <strong>{fieldReports.length}</strong>

                <small>{t("fieldReportsReceived")}</small>
              </div>

              <div className="stat-card warning">
                <span>{t("mediumHigh")}</span>

                <strong>
                  {
                    fieldReports.filter(
                      (report) =>
                        report.severity === "Medium" ||
                        report.severity === "High"
                    ).length
                  }
                </strong>

                <small>{t("requiresAttention")}</small>
              </div>

              <div className="stat-card danger">
                <span>{t("critical")}</span>

                <strong>
                  {
                    fieldReports.filter(
                      (report) => report.severity === "Critical"
                    ).length
                  }
                </strong>

                <small>{t("immediateAttention")}</small>
              </div>

              <div className="stat-card">
                <span>{t("low")}</span>

                <strong>
                  {
                    fieldReports.filter(
                      (report) => report.severity === "Low"
                    ).length
                  }
                </strong>

                <small>{t("lowPriorityReports")}</small>
              </div>
            </section>

            {/* FIELD REPORT INCIDENTS */}

            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("fieldIntelligence")}
                  </div>

                  <h3>{t("reportedIncidents")}</h3>
                </div>

                <div className="monitoring-badge">
                  {t("liveData")}
                </div>
              </div>

              {fieldReports.length === 0 ? (
                <div className="empty-route">
                  <div>✓</div>

                  <h3>{t("noFieldIncidents")}</h3>

                  <p>{t("noFieldIncidentsDescription")}</p>
                </div>
              ) : (
                <div className="field-history-list">
                  {fieldReports.map((report) => (
                    <div
                      className="field-history-card"
                      key={report.id}
                    >
                      <div className="history-icon">⚠</div>

                      <div className="history-main">
                        <div className="history-top">
                          <div>
                            <strong>
                              {getTranslatedIncidentType(report.type)}
                            </strong>

                            <span>{report.time}</span>
                          </div>

                          <div
                            className={`severity-badge ${report.severity.toLowerCase()}`}
                          >
                            {getTranslatedSeverity(report.severity)}
                          </div>
                        </div>

                        <p>{report.description}</p>

                        <div className="history-location">
                          📍 {report.location}
                        </div>

                        <button
                          className="delete-report-button"
                          onClick={() => {
                            setFieldReports(
                              (previousReports) =>
                                previousReports.filter(
                                  (item) => item.id !== report.id
                                )
                            );
                          }}
                        >
                          {t("deleteReport")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* INCIDENT FEED */}

            <section className="panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("liveIncidentFeed")}
                  </div>

                  <h3>{t("reportedIncidents")}</h3>
                </div>

                <div>
                  <button
                    className="primary-button"
                    onClick={() =>
                      setShowIncidentForm(!showIncidentForm)
                    }
                  >
                    + {t("reportIncident")}
                  </button>
                </div>
              </div>

              {/* NEW INCIDENT FORM */}

              {showIncidentForm && (
                <div className="incident-form-panel">
                  <div className="panel-label">
                    {t("newIncidentReport")}
                  </div>

                  <h3>{t("reportLogisticsIncident")}</h3>

                  <div className="incident-form-grid">
                    <div>
                      <label>{t("incidentType")}</label>

                      <select
                        value={newIncident.type}
                        onChange={(event) =>
                          setNewIncident({
                            ...newIncident,
                            type: event.target.value,
                          })
                        }
                      >
                        <option value="Road Blockage">
                          {t("roadBlockage")}
                        </option>

                        <option value="Landslide">
                          {t("landslide")}
                        </option>

                        <option value="Heavy Rainfall">
                          {t("heavyRainfallIncident")}
                        </option>

                        <option value="Vehicle Breakdown">
                          {t("vehicleBreakdown")}
                        </option>

                        <option value="Supply Shortage">
                          {t("supplyShortage")}
                        </option>

                        <option value="Other">
                          {t("otherIncident")}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label>{t("severity")}</label>

                      <select
                        value={newIncident.severity}
                        onChange={(event) =>
                          setNewIncident({
                            ...newIncident,
                            severity: event.target.value,
                          })
                        }
                      >
                        <option value="Normal">
                          {t("normal")}
                        </option>

                        <option value="High">
                          {t("high")}
                        </option>

                        <option value="Emergency">
                          {t("emergencyPriority")}
                        </option>
                      </select>
                    </div>

                    <div className="full-field">
                      <label>{t("location")}</label>

                      <input
                        type="text"
                        placeholder={t("incidentLocationPlaceholder")}
                        value={newIncident.location}
                        onChange={(event) =>
                          setNewIncident({
                            ...newIncident,
                            location: event.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="full-field">
                      <label>{t("description")}</label>

                      <textarea
                        placeholder={t(
                          "incidentDescriptionPlaceholder"
                        )}
                        value={newIncident.description}
                        onChange={(event) =>
                          setNewIncident({
                            ...newIncident,
                            description: event.target.value,
                          })
                        }
                      ></textarea>
                    </div>
                  </div>

                  <button
                    className="generate-button"
                    onClick={reportIncident}
                  >
                    {t("submitIncidentReport")}
                  </button>
                </div>
              )}

              {/* INCIDENT FILTER */}

              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("liveIncidentMonitoring")}
                  </div>
                </div>

                <select
                  className="incident-filter"
                  value={incidentFilter}
                  onChange={(event) =>
                    setIncidentFilter(event.target.value)
                  }
                >
                  <option value="All">
                    {t("all")}
                  </option>

                  <option value="Normal">
                    {t("normal")}
                  </option>

                  <option value="High">
                    {t("high")}
                  </option>

                  <option value="Emergency">
                    {t("emergencyPriority")}
                  </option>
                </select>
              </div>

              {/* INCIDENT LIST */}

              <div className="incident-list">
                {incidents
                  .filter(
                    (incident) =>
                      incidentFilter === "All" ||
                      incident.severity === incidentFilter
                  )
                  .map((incident) => (
                    <div
                      className="incident-card"
                      key={incident.id}
                    >
                      <div
                        className={`incident-icon ${incident.severity === "Emergency"
                          ? "red-icon"
                          : incident.severity === "High"
                            ? "orange-icon"
                            : "blue-icon"
                          }`}
                      >
                        !
                      </div>

                      <div className="incident-main">
                        <div className="incident-card-top">
                          <strong>
                            {getTranslatedIncidentType(incident.type)}
                          </strong>

                          <span
                            className={`severity-badge ${incident.severity.toLowerCase()}`}
                          >
                            {getTranslatedSeverity(
                              incident.severity
                            )}
                          </span>
                        </div>

                        <span className="incident-location">
                          📍 {incident.location}
                        </span>

                        <p>
                          {incident.description ===
                            "Road disruption reported on the logistics corridor."
                            ? t("roadDisruptionDescription")
                            : incident.description ===
                              "Heavy rainfall may affect vehicle movement."
                              ? t("heavyRainfallDescription")
                              : incident.description ===
                                "Route conditions have been updated."
                                ? t("routeConditionsDescription")
                                : incident.description}
                        </p>

                        <div className="incident-meta">
                          <span>{incident.time}</span>

                          <span>•</span>

                          <span>
                            {incident.status === "Active"
                              ? t("active")
                              : incident.status === "Monitoring"
                                ? t("monitoring")
                                : incident.status === "Resolved"
                                  ? t("resolved")
                                  : incident.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          </section>
        )}

        {/* ======================================================
            SUPPLIES
        ====================================================== */}

        {activePage === "Supplies" && (
          <section className="risk-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">
                  {t("resourceManagement")}
                </div>

                <h3>{t("supplyCentre")}</h3>

                <p>{t("supplyCentreDescription")}</p>
              </div>

              <div className="ai-large-icon">▣</div>
            </div>

            <section className="stats">
              <div className="stat-card">
                <span>{t("medical")}</span>
                <strong>82%</strong>
                <small>{t("regionalStock")}</small>
              </div>

              <div className="stat-card">
                <span>{t("food")}</span>
                <strong>68%</strong>
                <small>{t("regionalStock")}</small>
              </div>

              <div className="stat-card">
                <span>{t("emergency")}</span>
                <strong>91%</strong>
                <small>{t("regionalStock")}</small>
              </div>

              <div className="stat-card warning">
                <span>{t("lowStock")}</span>
                <strong>01</strong>
                <small>{t("requiresAttention")}</small>
              </div>
            </section>

            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("regionalResourceStatus")}
                  </div>

                  <h3>{t("supplyAvailability")}</h3>
                </div>

                <div className="monitoring-badge">
                  {t("liveMonitoring")}
                </div>
              </div>

              <div className="supply-management-list">
                <div className="supply-management-card">
                  <div className="supply-info">
                    <div className="supply-icon">✚</div>

                    <div>
                      <strong>
                        {t("medicalSupplies")}
                      </strong>

                      <span>
                        {t("medicalSuppliesDescription")}
                      </span>
                    </div>
                  </div>

                  <div className="supply-progress-area">
                    <div className="supply-progress-top">
                      <span>{t("stockLevel")}</span>
                      <strong>82%</strong>
                    </div>

                    <div className="progress">
                      <span style={{ width: "82%" }}></span>
                    </div>
                  </div>

                  <div className="stock-status good">
                    {t("available")}
                  </div>
                </div>

                <div className="supply-management-card">
                  <div className="supply-info">
                    <div className="supply-icon">▣</div>

                    <div>
                      <strong>
                        {t("foodEssentialSupplies")}
                      </strong>

                      <span>
                        {t(
                          "foodEssentialSuppliesDescription"
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="supply-progress-area">
                    <div className="supply-progress-top">
                      <span>{t("stockLevel")}</span>
                      <strong>68%</strong>
                    </div>

                    <div className="progress">
                      <span style={{ width: "68%" }}></span>
                    </div>
                  </div>

                  <div className="stock-status medium">
                    {t("monitor")}
                  </div>
                </div>

                <div className="supply-management-card">
                  <div className="supply-info">
                    <div className="supply-icon">⚠</div>

                    <div>
                      <strong>
                        {t("emergencyRelief")}
                      </strong>

                      <span>
                        {t("emergencyReliefDescription")}
                      </span>
                    </div>
                  </div>

                  <div className="supply-progress-area">
                    <div className="supply-progress-top">
                      <span>{t("stockLevel")}</span>
                      <strong>91%</strong>
                    </div>

                    <div className="progress">
                      <span style={{ width: "91%" }}></span>
                    </div>
                  </div>

                  <div className="stock-status good">
                    {t("available")}
                  </div>
                </div>
              </div>
            </section>

            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    {t("regionalDistribution")}
                  </div>

                  <h3>{t("supplyHubs")}</h3>
                </div>
              </div>

              <div className="supply-hub-grid">
                <div className="supply-hub">
                  <strong>{t("guwahati")}</strong>
                  <span>{t("mainDistributionHub")}</span>
                  <b>{t("highAvailability")}</b>
                </div>

                <div className="supply-hub">
                  <strong>{t("shillong")}</strong>
                  <span>{t("regionalHub")}</span>
                  <b>{t("goodAvailability")}</b>
                </div>

                <div className="supply-hub">
                  <strong>{t("dibrugarh")}</strong>
                  <span>{t("regionalHub")}</span>
                  <b>{t("goodAvailability")}</b>
                </div>

                <div className="supply-hub">
                  <strong>{t("silchar")}</strong>
                  <span>{t("emergencyHub")}</span>
                  <b>{t("monitorStock")}</b>
                </div>
              </div>
            </section>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
