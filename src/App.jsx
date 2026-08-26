import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  // AI Risk
  const [rainfall, setRainfall] = useState(45);
  const [roadCondition, setRoadCondition] = useState(30);
  const [weatherRisk, setWeatherRisk] = useState(25);
  const [landslideRisk, setLandslideRisk] = useState(20);

  // Route Planner
  const [source, setSource] = useState("Guwahati");
  const [destination, setDestination] = useState("Shillong");
  const [cargoType, setCargoType] = useState("Medicines & Medical Supplies");
  const [priority, setPriority] = useState("Normal");
  const [routeGenerated, setRouteGenerated] = useState(false);

  const [incidentType, setIncidentType] = useState("Road Blocked");
  const [severity, setSeverity] = useState("Medium");
  const [reportDescription, setReportDescription] = useState("");
  const [location, setLocation] = useState("");
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [fieldReports, setFieldReports] = useState(() => {
    try {
      const savedReports = localStorage.getItem("linkpurva_field_reports");
      return savedReports ? JSON.parse(savedReports) : [];
    } catch (error) {
      console.error("Unable to load field reports:", error);
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem(
      "linkpurva_field_reports",
      JSON.stringify(fieldReports)
    );
  }, [fieldReports]);

  const menuItems = [
    ["◈", "Dashboard"],
    ["⌁", "AI Risk"],
    ["⌖", "Route Planner"],
    ["◉", "Vehicle Tracking"],
    ["⚠", "Incidents"],
    ["▣", "Supplies"],
    ["📍", "Field Reports"],
  ];

  const riskScore = Math.min(
    100,
    Math.round(
      rainfall * 0.3 +
      roadCondition * 0.3 +
      weatherRisk * 0.2 +
      landslideRisk * 0.2
    )
  );

  const riskLevel =
    riskScore < 35
      ? "LOW RISK"
      : riskScore < 65
        ? "MODERATE RISK"
        : "HIGH RISK";

  const riskColor =
    riskScore < 35
      ? "#35c79b"
      : riskScore < 65
        ? "#d4953c"
        : "#d95d5d";

  const generateRoute = () => {
    setRouteGenerated(true);
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocation("GPS is not supported on this device");
      return;
    }

    setLocation("Getting current location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        setLocation(
          `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
        );
      },
      () => {
        setLocation("Unable to get location");
      }
    );
  }; const submitFieldReport = (e) => {
    e.preventDefault();

    if (!reportDescription.trim()) {
      alert("Please enter incident details.");
      return;
    }

    if (!location || location === "Getting current location...") {
      alert("Please capture your current location first.");
      return;
    }

    const newReport = {
      id: Date.now(),
      type: incidentType,
      severity: severity,
      description: reportDescription,
      location: location,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setFieldReports((prevReports) => [
      newReport,
      ...prevReports,
    ]);

    setReportSubmitted(true);
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">L</div>

          <div>
            <h1>LINKPURVA</h1>
            <span>SMART LOGISTICS</span>
          </div>
        </div>

        <nav className="navigation">
          {menuItems.map(([icon, name]) => (
            <button
              key={name}
              className={`nav-item ${activePage === name ? "active" : ""
                }`}
              onClick={() => setActivePage(name)}
            >
              <span className="nav-icon">{icon}</span>
              {name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="status">
            <span className="status-dot"></span>
            SYSTEM ONLINE
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <div>
            <div className="eyebrow">NORTH-EAST INDIA</div>
            <h2>{activePage}</h2>
          </div>

          <div className="top-actions">
            <button className="notification">◔</button>

            <div className="profile">
              <div className="avatar">LP</div>

              <div>
                <strong>Operations</strong>
                <span>Control Centre</span>
              </div>
            </div>
          </div>
        </header>

        {/* ===================================================== */}
        {/* DASHBOARD */}
        {/* ===================================================== */}

        {activePage === "Dashboard" && (
          <>
            <section className="welcome">
              <div>
                <h3>Welcome to LINKPURVA</h3>
                <p>
                  AI-powered logistics intelligence for North-East India.
                </p>
              </div>

              <div className="live-badge">
                <span></span>
                LIVE MONITORING
              </div>
            </section>

            <section className="stats">
              <div className="stat-card">
                <span>ACTIVE VEHICLES</span>
                <strong>24</strong>
                <small>↑ 8% this week</small>
              </div>

              <div className="stat-card">
                <span>ACTIVE ROUTES</span>
                <strong>18</strong>
                <small>12 optimized by AI</small>
              </div>

              <div className="stat-card warning">
                <span>AT RISK</span>
                <strong>05</strong>
                <small>Requires attention</small>
              </div>

              <div className="stat-card danger">
                <span>INCIDENTS</span>
                <strong>{2 + fieldReports.length}</strong>
                <small>Last 24 hours</small>
              </div>
            </section>

            <section className="dashboard-grid">
              <section className="panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      LOGISTICS ACCESSIBILITY MAP
                    </div>
                    <h3>Regional Network</h3>
                  </div>
                </div>

                <div className="real-map">
                  <iframe
                    title="North East India Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C21.5%2C97.5%2C29.5&layer=mapnik"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  ></iframe>
                </div>
              </section>

              <section className="panel ai-panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">AI RISK ANALYSIS</div>
                    <h3>Regional Risk</h3>
                  </div>

                  <div className="ai-icon">⌁</div>
                </div>

                <div className="risk-score">
                  <div className="score-circle">
                    <strong>{riskScore}</strong>
                    <span>RISK SCORE</span>
                  </div>

                  <div>
                    <div className="risk-title">{riskLevel}</div>

                    <p>
                      Based on weather, rainfall, road conditions and
                      terrain information.
                    </p>
                  </div>
                </div>

                <div className="recommendation">
                  <span>AI RECOMMENDATION</span>

                  <p>
                    Continue monitoring regional logistics conditions and
                    use alternative routes where required.
                  </p>

                  <button onClick={() => setActivePage("AI Risk")}>
                    VIEW FULL ANALYSIS
                  </button>
                </div>
              </section>
            </section>

            <section className="lower-grid">
              <section className="panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">LIVE UPDATES</div>
                    <h3>Recent Incidents</h3>
                  </div>

                  <button
                    className="view-button"
                    onClick={() => setActivePage("Incidents")}
                  >
                    View all →
                  </button>
                </div>
                {fieldReports.slice(0, 3).map((report) => (
                  <div className="incident" key={report.id}>
                    <div
                      className={`incident-icon ${report.severity === "Critical" || report.severity === "High"
                        ? "red-icon"
                        : report.severity === "Medium"
                          ? "orange-icon"
                          : "blue-icon"
                        }`}
                    >
                      {report.severity === "Critical" || report.severity === "High"
                        ? "!"
                        : report.severity === "Medium"
                          ? "⚠"
                          : "i"}
                    </div>

                    <div>
                      <strong>{report.type}</strong>
                      <span>{report.location}</span>
                    </div>

                    <time>{report.time}</time>
                  </div>
                ))}

                <div className="incident">
                  <div className="incident-icon red-icon">!</div>

                  <div>
                    <strong>Road disruption reported</strong>
                    <span>NH-15 near Dibrugarh</span>
                  </div>

                  <time>12 min</time>
                </div>

                <div className="incident">
                  <div className="incident-icon orange-icon">⚠</div>

                  <div>
                    <strong>Heavy rainfall alert</strong>
                    <span>Meghalaya logistics corridor</span>
                  </div>

                  <time>34 min</time>
                </div>

                <div className="incident">
                  <div className="incident-icon blue-icon">i</div>

                  <div>
                    <strong>Route conditions updated</strong>
                    <span>Guwahati to Shillong</span>
                  </div>

                  <time>1 hr</time>
                </div>
              </section>

              <section className="panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">RESOURCE STATUS</div>
                    <h3>Supply Availability</h3>
                  </div>
                </div>

                <div className="supply-row">
                  <div>
                    <strong>Medical</strong>
                    <span>Regional stock</span>
                  </div>

                  <div className="progress">
                    <span style={{ width: "82%" }}></span>
                  </div>

                  <strong>82%</strong>
                </div>

                <div className="supply-row">
                  <div>
                    <strong>Food</strong>
                    <span>Regional stock</span>
                  </div>

                  <div className="progress">
                    <span style={{ width: "68%" }}></span>
                  </div>

                  <strong>68%</strong>
                </div>

                <div className="supply-row">
                  <div>
                    <strong>Emergency</strong>
                    <span>Regional stock</span>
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

        {/* ===================================================== */}
        {/* AI RISK */}
        {/* ===================================================== */}

        {activePage === "AI Risk" && (
          <section className="risk-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">AI-PREDICTIVE ANALYSIS</div>

                <h3>Logistics Risk Intelligence</h3>

                <p>
                  Analyse environmental and infrastructure factors
                  affecting logistics routes.
                </p>
              </div>

              <div className="ai-large-icon">⌁</div>
            </div>

            <div className="risk-dashboard">
              <section className="panel big-risk-card">
                <div className="panel-label">
                  CURRENT RISK ASSESSMENT
                </div>

                <div className="big-risk-content">
                  <div
                    className="big-score-circle"
                    style={{ borderColor: riskColor }}
                  >
                    <strong>{riskScore}</strong>
                    <span>OUT OF 100</span>
                  </div>

                  <div>
                    <div
                      className="big-risk-level"
                      style={{ color: riskColor }}
                    >
                      {riskLevel}
                    </div>

                    <h4>Regional Logistics Assessment</h4>

                    <p>
                      LINKPURVA combines multiple environmental and
                      infrastructure indicators to estimate potential
                      logistics disruption.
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
                    <span>LOW</span>
                    <span>MODERATE</span>
                    <span>HIGH</span>
                  </div>
                </div>
              </section>

              <section className="panel recommendation-card">
                <div className="panel-label">AI RECOMMENDATION</div>

                <div className="recommendation-big-icon">✦</div>

                <h3>
                  {riskScore < 35
                    ? "Routes are stable"
                    : riskScore < 65
                      ? "Monitor conditions"
                      : "Consider alternate routes"}
                </h3>

                <p>
                  The AI analysis recommends adjusting logistics
                  decisions according to current risk indicators.
                </p>

                <button
                  className="primary-button"
                  onClick={() => setActivePage("Route Planner")}
                >
                  OPEN ROUTE PLANNER
                </button>
              </section>
            </div>

            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">LIVE RISK FACTORS</div>
                  <h3>Risk Parameters</h3>
                </div>

                <div className="monitoring-badge">
                  ● LIVE MONITORING
                </div>
              </div>

              <div className="factor-grid">
                <div className="factor">
                  <div className="factor-top">
                    <span>RAINFALL</span>
                    <strong>{rainfall}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={rainfall}
                    onChange={(e) =>
                      setRainfall(Number(e.target.value))
                    }
                  />

                  <small>
                    Higher rainfall can increase route disruption.
                  </small>
                </div>

                <div className="factor">
                  <div className="factor-top">
                    <span>ROAD CONDITION</span>
                    <strong>{roadCondition}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={roadCondition}
                    onChange={(e) =>
                      setRoadCondition(Number(e.target.value))
                    }
                  />

                  <small>
                    Poor road conditions affect delivery reliability.
                  </small>
                </div>

                <div className="factor">
                  <div className="factor-top">
                    <span>WEATHER RISK</span>
                    <strong>{weatherRisk}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={weatherRisk}
                    onChange={(e) =>
                      setWeatherRisk(Number(e.target.value))
                    }
                  />

                  <small>
                    Weather events can affect logistics movement.
                  </small>
                </div>

                <div className="factor">
                  <div className="factor-top">
                    <span>LANDSLIDE RISK</span>
                    <strong>{landslideRisk}%</strong>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={landslideRisk}
                    onChange={(e) =>
                      setLandslideRisk(Number(e.target.value))
                    }
                  />

                  <small>
                    Terrain conditions are important in North-East India.
                  </small>
                </div>
              </div>
            </section>

            <section className="risk-explanation">
              <div>
                <div className="panel-label">
                  HOW THE AI MODEL WORKS
                </div>

                <h3>Multi-factor logistics risk analysis</h3>

                <p>
                  LINKPURVA processes different indicators together to
                  create a single understandable logistics risk score.
                  The final system can later connect to real-time
                  weather, road, GPS and government datasets.
                </p>
              </div>

              <div className="formula">
                <span>SIMPLIFIED RISK MODEL</span>

                <strong>
                  Risk = Environment + Road + Weather + Terrain
                </strong>

                <small>
                  Current version demonstrates the AI decision workflow.
                </small>
              </div>
            </section>
          </section>
        )}

        {/* ===================================================== */}
        {/* ROUTE PLANNER */}
        {/* ===================================================== */}

        {activePage === "Route Planner" && (
          <section className="route-page">
            <div className="route-header">
              <div>
                <div className="eyebrow">
                  AI ROUTE OPTIMIZATION
                </div>

                <h3>Route Planner</h3>

                <p>
                  Compare logistics routes and identify the most
                  suitable option.
                </p>
              </div>

              <div className="route-ai-icon">⌖</div>
            </div>

            <div className="route-layout">
              {/* JOURNEY DETAILS */}
              <section className="panel route-form">
                <div className="panel-label">PLAN A ROUTE</div>

                <h3>Journey Details</h3>

                {/* START */}
                <label>START LOCATION</label>

                <select
                  value={source}
                  onChange={(e) => {
                    setSource(e.target.value);
                    setRouteGenerated(false);
                  }}
                >
                  <option>Guwahati</option>
                  <option>Dibrugarh</option>
                  <option>Tezpur</option>
                  <option>Silchar</option>
                </select>

                {/* DESTINATION */}
                <label>DESTINATION</label>

                <select
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    setRouteGenerated(false);
                  }}
                >
                  <option>Shillong</option>
                  <option>Itanagar</option>
                  <option>Bomdila</option>
                  <option>Aizawl</option>
                </select>

                {/* CARGO */}
                <label>CARGO / SUPPLY TYPE</label>

                <select
                  value={cargoType}
                  onChange={(e) => {
                    setCargoType(e.target.value);
                    setRouteGenerated(false);
                  }}
                >
                  <option>Medicines & Medical Supplies</option>
                  <option>Food & Essential Supplies</option>
                  <option>Emergency Relief Materials</option>
                  <option>Agricultural Supplies</option>
                  <option>Construction Materials</option>
                </select>

                {/* PRIORITY */}
                <label>DELIVERY PRIORITY</label>

                <select
                  value={priority}
                  onChange={(e) => {
                    setPriority(e.target.value);
                    setRouteGenerated(false);
                  }}
                >
                  <option>Normal</option>
                  <option>High</option>
                  <option>Emergency</option>
                </select>

                <button
                  className="generate-button"
                  onClick={generateRoute}
                >
                  ✦ GENERATE AI ROUTES
                </button>

                <div className="planner-note">
                  <span>✦</span>

                  <p>
                    The AI compares distance, estimated time, cargo
                    requirements, priority and regional risk
                    conditions.
                  </p>
                </div>
              </section>

              {/* ROUTE RESULTS */}
              <section className="panel route-results">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">
                      ROUTE COMPARISON
                    </div>

                    <h3>AI Recommendations</h3>
                  </div>

                  {routeGenerated && (
                    <div className="route-ready">
                      ● ROUTES READY
                    </div>
                  )}
                </div>

                {!routeGenerated ? (
                  <div className="empty-route">
                    <div>⌖</div>

                    <h3>Ready to plan your route</h3>

                    <p>
                      Select a start location, destination, cargo type
                      and delivery priority, then let LINKPURVA analyse
                      the available options.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* SELECTED JOURNEY SUMMARY */}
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
                          CARGO / SUPPLY
                        </span>

                        <strong
                          style={{
                            display: "block",
                            marginTop: "5px",
                            fontSize: "10px",
                          }}
                        >
                          {cargoType}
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
                          DELIVERY PRIORITY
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
                          {priority}
                        </strong>
                      </div>
                    </div>

                    {/* RECOMMENDED ROUTE */}
                    <div className="route-option recommended">
                      <div className="route-option-top">
                        <div>
                          <div className="recommended-badge">
                            ✦ RECOMMENDED
                          </div>

                          <h3>
                            {source} → {destination}
                          </h3>
                        </div>

                        <div className="route-risk-low">
                          ● LOW RISK
                        </div>
                      </div>

                      <div className="route-details">
                        <div>
                          <span>DISTANCE</span>
                          <strong>104 km</strong>
                        </div>

                        <div>
                          <span>EST. TIME</span>
                          <strong>2h 35m</strong>
                        </div>

                        <div>
                          <span>AI SCORE</span>
                          <strong>92/100</strong>
                        </div>
                      </div>

                      <p>
                        Recommended for{" "}
                        <strong>{priority.toLowerCase()}</strong>{" "}
                        delivery of {cargoType.toLowerCase()} due to
                        lower predicted disruption and better overall
                        route conditions.
                      </p>
                    </div>

                    {/* ALTERNATE ROUTE */}
                    <div className="route-option">
                      <div className="route-option-top">
                        <div>
                          <div className="alternate-badge">
                            ALTERNATE
                          </div>

                          <h3>
                            Alternate Regional Corridor
                          </h3>
                        </div>

                        <div className="route-risk-medium">
                          ● MODERATE RISK
                        </div>
                      </div>

                      <div className="route-details">
                        <div>
                          <span>DISTANCE</span>
                          <strong>126 km</strong>
                        </div>

                        <div>
                          <span>EST. TIME</span>
                          <strong>3h 15m</strong>
                        </div>

                        <div>
                          <span>AI SCORE</span>
                          <strong>71/100</strong>
                        </div>
                      </div>

                      <p>
                        An alternative option when the recommended
                        route is unavailable.
                      </p>
                    </div>

                    {/* AI INSIGHT */}
                    <div className="ai-route-explanation">
                      <span>AI ROUTE INSIGHT</span>

                      <p>
                        The recommended route currently provides the
                        best balance between travel time, predicted
                        logistics risk and the selected delivery
                        priority.
                      </p>
                    </div>
                  </>
                )}
              </section>
            </div>

            {/* ROUTE MAP */}
            {routeGenerated && (
              <section className="panel route-map-panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">LIVE MAP</div>
                    <h3>Route Visualization</h3>
                  </div>
                </div>

                <div className="route-map">
                  <iframe
                    title="Route Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C21.5%2C97.5%2C29.5&layer=mapnik"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  ></iframe>

                  <div className="route-map-legend">
                    <span>
                      <i className="route-green"></i>
                      Recommended
                    </span>

                    <span>
                      <i className="route-orange"></i>
                      Alternate
                    </span>
                  </div>
                </div>
              </section>
            )}
          </section>
        )}

        {/* ===================================================== */}
        {/* VEHICLE TRACKING */}
        {/* ===================================================== */}

        {activePage === "Vehicle Tracking" && (
          <section className="risk-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">
                  LIVE VEHICLE MONITORING
                </div>

                <h3>Vehicle Tracking</h3>

                <p>
                  Monitor active logistics vehicles across the
                  North-East India network.
                </p>
              </div>

              <div className="ai-large-icon">◉</div>
            </div>

            {/* VEHICLE STATS */}
            <section className="stats">
              <div className="stat-card">
                <span>ACTIVE VEHICLES</span>
                <strong>24</strong>
                <small>Currently moving</small>
              </div>

              <div className="stat-card">
                <span>ON ROUTE</span>
                <strong>18</strong>
                <small>Live journeys</small>
              </div>

              <div className="stat-card warning">
                <span>DELAYED</span>
                <strong>04</strong>
                <small>Needs attention</small>
              </div>

              <div className="stat-card danger">
                <span>AT RISK</span>
                <strong>02</strong>
                <small>Requires monitoring</small>
              </div>
            </section>

            {/* VEHICLE LIST */}
            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    LIVE VEHICLE STATUS
                  </div>

                  <h3>Active Fleet</h3>
                </div>

                <div className="monitoring-badge">
                  ● LIVE TRACKING
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "10px",
                }}
              >
                {[
                  {
                    id: "LP-204",
                    route: "Guwahati → Shillong",
                    cargo: "Medical Supplies",
                    status: "ON ROUTE",
                    location: "Umiam",
                    time: "12 min ago",
                  },
                  {
                    id: "LP-118",
                    route: "Dibrugarh → Tezpur",
                    cargo: "Food Supplies",
                    status: "ON ROUTE",
                    location: "Tinsukia",
                    time: "8 min ago",
                  },
                  {
                    id: "LP-307",
                    route: "Silchar → Aizawl",
                    cargo: "Emergency Relief",
                    status: "DELAYED",
                    location: "Silchar",
                    time: "21 min ago",
                  },
                  {
                    id: "LP-421",
                    route: "Guwahati → Itanagar",
                    cargo: "Agricultural Supplies",
                    status: "AT RISK",
                    location: "Baihata",
                    time: "5 min ago",
                  },
                ].map((vehicle) => (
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
                        Vehicle
                      </span>
                    </div>

                    <div>
                      <strong
                        style={{
                          display: "block",
                          fontSize: "11px",
                        }}
                      >
                        {vehicle.route}
                      </strong>

                      <span
                        style={{
                          display: "block",
                          color: "#718087",
                          fontSize: "9px",
                          marginTop: "4px",
                        }}
                      >
                        {vehicle.cargo}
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
                        CURRENT LOCATION
                      </span>

                      <strong
                        style={{
                          display: "block",
                          fontSize: "10px",
                          marginTop: "4px",
                        }}
                      >
                        {vehicle.location}
                      </strong>
                    </div>

                    <div>
                      <span
                        style={{
                          display: "block",
                          color:
                            vehicle.status === "AT RISK"
                              ? "#e56b6b"
                              : vehicle.status === "DELAYED"
                                ? "#e5a24d"
                                : "#35c7a7",
                          fontSize: "9px",
                          fontWeight: "800",
                        }}
                      >
                        ● {vehicle.status}
                      </span>

                      <span
                        style={{
                          display: "block",
                          color: "#68777e",
                          fontSize: "8px",
                          marginTop: "4px",
                        }}
                      >
                        Updated {vehicle.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* VEHICLE MAP */}
            <section className="panel route-map-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    VEHICLE LOCATION MAP
                  </div>

                  <h3>Fleet Overview</h3>
                </div>
              </div>

              <div className="route-map">
                <iframe
                  title="Vehicle Tracking Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C21.5%2C97.5%2C29.5&layer=mapnik"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                ></iframe>

                <div className="route-map-legend">
                  <span>
                    <i className="route-green"></i>
                    Active
                  </span>

                  <span>
                    <i className="route-orange"></i>
                    Delayed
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
                    At Risk
                  </span>
                </div>
              </div>
            </section>
          </section>
        )}
        {/* ===================================================== */}
        {/* FIELD REPORTS */}
        {/* ===================================================== */}

        {activePage === "Field Reports" && (
          <section className="field-report-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">FIELD INTELLIGENCE</div>
                <h3>Report Field Incident</h3>

                <p>
                  Submit real-time accessibility and logistics updates from the field.
                </p>
              </div>

              <div className="ai-large-icon">📍</div>
            </div>

            <section className="panel field-report-panel">
              {!reportSubmitted ? (
                <form onSubmit={submitFieldReport}>
                  <div className="field-report-grid">

                    <div className="form-group">
                      <label>INCIDENT TYPE</label>

                      <select
                        value={incidentType}
                        onChange={(e) => setIncidentType(e.target.value)}
                      >
                        <option>Road Blocked</option>
                        <option>Landslide</option>
                        <option>Flooding</option>
                        <option>Road Damage</option>
                        <option>Bridge Damage</option>
                        <option>Heavy Traffic</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>SEVERITY</label>

                      <select
                        value={severity}
                        onChange={(e) => setSeverity(e.target.value)}
                      >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Critical</option>
                      </select>
                    </div>

                  </div>

                  <div className="form-group">
                    <label>LIVE GPS LOCATION</label>

                    <div className="location-box">
                      <span>
                        {location || "Location not captured"}
                      </span>

                      <button
                        type="button"
                        className="location-button"
                        onClick={getCurrentLocation}
                      >
                        📍 GET CURRENT LOCATION
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>INCIDENT DESCRIPTION</label>

                    <textarea
                      value={reportDescription}
                      onChange={(e) =>
                        setReportDescription(e.target.value)
                      }
                      placeholder="Describe the current situation..."
                      rows="5"
                    />
                  </div>

                  <div className="field-report-note">
                    <strong>LIVE FIELD REPORTING</strong>

                    <p>
                      GPS location, incident type and severity will be sent
                      to the LINKPURVA control centre for accessibility analysis.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="generate-button"
                  >
                    📡 SUBMIT FIELD REPORT
                  </button>
                </form>
              ) : (
                <div className="report-success">
                  <div>✓</div>

                  <h3>Field Report Submitted</h3>

                  <p>
                    The incident has been sent to the LINKPURVA control centre
                    for accessibility and logistics risk analysis.
                  </p>

                  <div className="report-summary">
                    <span>TYPE: {incidentType}</span>
                    <span>SEVERITY: {severity}</span>
                    <span>LOCATION: {location}</span>
                  </div>

                  <button
                    className="primary-button"
                    onClick={() => {
                      setReportSubmitted(false);
                      setReportDescription("");
                      setLocation("");
                    }}
                  >
                    CREATE ANOTHER REPORT
                  </button>
                </div>
              )}
            </section>
            {/* FIELD REPORT HISTORY */}
            {fieldReports.length > 0 && (
              <section className="panel field-history-panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-label">REPORT HISTORY</div>
                    <h3>Recent Field Reports</h3>
                  </div>

                  <div className="history-actions">
                    <div className="monitoring-badge">
                      ● {fieldReports.length} REPORT
                      {fieldReports.length !== 1 ? "S" : ""}
                    </div>

                    <button
                      className="clear-history-button"
                      onClick={() => {
                        const confirmed = window.confirm(
                          "Are you sure you want to clear all field reports?"
                        );

                        if (confirmed) {
                          setFieldReports([]);
                        }
                      }}
                    >
                      CLEAR HISTORY
                    </button>
                  </div>
                </div>

                <div className="field-history-list">
                  {fieldReports.map((report) => (
                    <div className="field-history-card" key={report.id}>

                      <div className="history-icon">
                        {report.type === "Landslide"
                          ? "⛰"
                          : report.type === "Flooding"
                            ? "≋"
                            : report.type === "Bridge Damage"
                              ? "⚠"
                              : "!"}
                      </div>

                      <div className="history-main">
                        <div className="history-top">
                          <div>
                            <strong>{report.type}</strong>
                            <span>{report.time}</span>
                          </div>

                          <div
                            className={`severity-badge ${report.severity.toLowerCase()}`}
                          >
                            {report.severity}
                          </div>
                        </div>

                        <p>{report.description}</p>

                        <div className="history-location">
                          📍 {report.location}
                        </div>
                        <button
                          className="delete-report-button"
                          onClick={() => {
                            setFieldReports((prevReports) =>
                              prevReports.filter((item) => item.id !== report.id)
                            );
                          }}
                        >
                          DELETE REPORT
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </section>
            )}
          </section>
        )}
        {/* =====================================================
    INCIDENTS
    ===================================================== */}

        {activePage === "Incidents" && (
          <section className="risk-page">
            <div className="risk-page-header">
              <div>
                <div className="eyebrow">LIVE INCIDENT MONITORING</div>
                <h3>Incident Centre</h3>
                <p>
                  Monitor reported accessibility and logistics incidents
                  across the regional network.
                </p>
              </div>

              <div className="ai-large-icon">⚠</div>
            </div>

            <section className="stats">
              <div className="stat-card">
                <span>TOTAL REPORTS</span>
                <strong>{fieldReports.length}</strong>
                <small>Field reports received</small>
              </div>

              <div className="stat-card warning">
                <span>MEDIUM / HIGH</span>
                <strong>
                  {
                    fieldReports.filter(
                      (report) =>
                        report.severity === "Medium" ||
                        report.severity === "High"
                    ).length
                  }
                </strong>
                <small>Requires attention</small>
              </div>

              <div className="stat-card danger">
                <span>CRITICAL</span>
                <strong>
                  {
                    fieldReports.filter(
                      (report) => report.severity === "Critical"
                    ).length
                  }
                </strong>
                <small>Immediate attention</small>
              </div>

              <div className="stat-card">
                <span>LOW</span>
                <strong>
                  {
                    fieldReports.filter(
                      (report) => report.severity === "Low"
                    ).length
                  }
                </strong>
                <small>Low priority reports</small>
              </div>
            </section>

            <section className="panel factors-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-label">FIELD INTELLIGENCE</div>
                  <h3>Reported Incidents</h3>
                </div>

                <div className="monitoring-badge">
                  ● LIVE DATA
                </div>
              </div>

              {fieldReports.length === 0 ? (
                <div className="empty-route">
                  <div>✓</div>
                  <h3>No field incidents reported</h3>
                  <p>
                    Field reports submitted from the Field Reports module
                    will appear here.
                  </p>
                </div>
              ) : (
                <div className="field-history-list">
                  {fieldReports.map((report) => (
                    <div
                      className="field-history-card"
                      key={report.id}
                    >
                      <div className="history-icon">
                        ⚠
                      </div>

                      <div className="history-main">
                        <div className="history-top">
                          <div>
                            <strong>{report.type}</strong>
                            <span>{report.time}</span>
                          </div>

                          <div
                            className={`severity-badge ${report.severity.toLowerCase()}`}
                          >
                            {report.severity}
                          </div>
                        </div>

                        <p>{report.description}</p>

                        <div className="history-location">
                          📍 {report.location}
                        </div>

                        <button
                          className="delete-report-button"
                          onClick={() => {
                            setFieldReports((prevReports) =>
                              prevReports.filter(
                                (item) => item.id !== report.id
                              )
                            );
                          }}
                        >
                          DELETE REPORT
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </section>
        )}
        {/* =====================================================
    SUPPLIES
    ===================================================== */}

        {activePage === "Supplies" && (
          <section className="risk-page">

            <div className="risk-page-header">
              <div>
                <div className="eyebrow">RESOURCE MANAGEMENT</div>
                <h3>Supply Centre</h3>
                <p>
                  Monitor essential supply availability across the
                  North-East India logistics network.
                </p>
              </div>

              <div className="ai-large-icon">▣</div>
            </div>

            {/* SUPPLY STATS */}
            <section className="stats">

              <div className="stat-card">
                <span>MEDICAL</span>
                <strong>82%</strong>
                <small>Regional stock</small>
              </div>

              <div className="stat-card">
                <span>FOOD</span>
                <strong>68%</strong>
                <small>Regional stock</small>
              </div>

              <div className="stat-card">
                <span>EMERGENCY</span>
                <strong>91%</strong>
                <small>Regional stock</small>
              </div>

              <div className="stat-card warning">
                <span>LOW STOCK</span>
                <strong>01</strong>
                <small>Requires attention</small>
              </div>

            </section>

            {/* SUPPLY AVAILABILITY */}
            <section className="panel factors-panel">

              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    REGIONAL RESOURCE STATUS
                  </div>
                  <h3>Supply Availability</h3>
                </div>

                <div className="monitoring-badge">
                  ● LIVE MONITORING
                </div>
              </div>

              <div className="supply-management-list">

                {/* MEDICAL */}
                <div className="supply-management-card">

                  <div className="supply-info">
                    <div className="supply-icon">✚</div>

                    <div>
                      <strong>Medical Supplies</strong>
                      <span>
                        Medicines, first-aid and medical equipment
                      </span>
                    </div>
                  </div>

                  <div className="supply-progress-area">
                    <div className="supply-progress-top">
                      <span>STOCK LEVEL</span>
                      <strong>82%</strong>
                    </div>

                    <div className="progress">
                      <span style={{ width: "82%" }}></span>
                    </div>
                  </div>

                  <div className="stock-status good">
                    AVAILABLE
                  </div>

                </div>

                {/* FOOD */}
                <div className="supply-management-card">

                  <div className="supply-info">
                    <div className="supply-icon">▣</div>

                    <div>
                      <strong>Food & Essential Supplies</strong>
                      <span>
                        Food, drinking water and daily essentials
                      </span>
                    </div>
                  </div>

                  <div className="supply-progress-area">
                    <div className="supply-progress-top">
                      <span>STOCK LEVEL</span>
                      <strong>68%</strong>
                    </div>

                    <div className="progress">
                      <span style={{ width: "68%" }}></span>
                    </div>
                  </div>

                  <div className="stock-status medium">
                    MONITOR
                  </div>

                </div>

                {/* EMERGENCY */}
                <div className="supply-management-card">

                  <div className="supply-info">
                    <div className="supply-icon">⚠</div>

                    <div>
                      <strong>Emergency Relief</strong>
                      <span>
                        Emergency response and relief materials
                      </span>
                    </div>
                  </div>

                  <div className="supply-progress-area">
                    <div className="supply-progress-top">
                      <span>STOCK LEVEL</span>
                      <strong>91%</strong>
                    </div>

                    <div className="progress">
                      <span style={{ width: "91%" }}></span>
                    </div>
                  </div>

                  <div className="stock-status good">
                    AVAILABLE
                  </div>

                </div>

              </div>

            </section>

            {/* SUPPLY LOCATIONS */}
            <section className="panel factors-panel">

              <div className="panel-header">
                <div>
                  <div className="panel-label">
                    REGIONAL DISTRIBUTION
                  </div>
                  <h3>Supply Hubs</h3>
                </div>
              </div>

              <div className="supply-hub-grid">

                <div className="supply-hub">
                  <strong>Guwahati</strong>
                  <span>Main Distribution Hub</span>
                  <b>High Availability</b>
                </div>

                <div className="supply-hub">
                  <strong>Shillong</strong>
                  <span>Regional Hub</span>
                  <b>Good Availability</b>
                </div>

                <div className="supply-hub">
                  <strong>Dibrugarh</strong>
                  <span>Regional Hub</span>
                  <b>Good Availability</b>
                </div>

                <div className="supply-hub">
                  <strong>Silchar</strong>
                  <span>Emergency Hub</span>
                  <b>Monitor Stock</b>
                </div>

              </div>

            </section>

          </section>
        )}
        {/* ===================================================== */}
        {/* OTHER PAGES */}
        {/* ===================================================== */}

        {activePage !== "Dashboard" &&
          activePage !== "AI Risk" &&
          activePage !== "Route Planner" &&
          activePage !== "Vehicle Tracking" &&
          activePage !== "Field Reports" &&
          activePage !== "Incidents" &&
          activePage !== "Supplies" && (
            <section className="coming-soon">
              <div>◈</div>

              <h3>{activePage}</h3>

              <p>
                This LINKPURVA module will be connected with live data
                in the next development phase.
              </p>
            </section>
          )}
      </main>
    </div>
  );
}

export default App;