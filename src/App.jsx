import { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  /* AI RISK */
  const [rainfall, setRainfall] = useState(45);
  const [roadCondition, setRoadCondition] = useState(30);
  const [weatherRisk, setWeatherRisk] = useState(25);
  const [landslideRisk, setLandslideRisk] = useState(20);

  /* ROUTE PLANNER */
  const [source, setSource] = useState("Guwahati");
  const [destination, setDestination] = useState("Shillong");
  const [cargoType, setCargoType] = useState(
    "Medicines & Medical Supplies"
  );
  const [priority, setPriority] = useState("Normal");
  const [routeGenerated, setRouteGenerated] = useState(false);

  /* INCIDENTS */
  const [incidentFilter, setIncidentFilter] = useState("All");
  const [showIncidentForm, setShowIncidentForm] = useState(false);

  const [incidents, setIncidents] = useState([
    {
      id: 1,
      type: "Road Blockage",
      location: "NH-15 near Dibrugarh",
      severity: "Emergency",
      description:
        "Road disruption reported on the logistics corridor.",
      time: "12 min ago",
      status: "Active",
    },
    {
      id: 2,
      type: "Heavy Rainfall",
      location: "Meghalaya Logistics Corridor",
      severity: "High",
      description:
        "Heavy rainfall may affect vehicle movement.",
      time: "34 min ago",
      status: "Monitoring",
    },
    {
      id: 3,
      type: "Route Condition",
      location: "Guwahati → Shillong",
      severity: "Normal",
      description:
        "Route conditions have been updated.",
      time: "1 hr ago",
      status: "Resolved",
    },
  ]);

  const [newIncident, setNewIncident] = useState({
    type: "Road Blockage",
    location: "",
    severity: "Normal",
    description: "",
  });

  /* SUPPLIES */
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

  const menuItems = [
    ["◈", "Dashboard"],
    ["⌁", "AI Risk"],
    ["⌖", "Route Planner"],
    ["◉", "Vehicle Tracking"],
    ["⚠", "Incidents"],
    ["▣", "Supplies"],
  ];

  /* RISK CALCULATION */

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

  /* ROUTE GENERATION */

  const generateRoute = () => {
    setRouteGenerated(true);
  };

  /* REPORT INCIDENT */

  const reportIncident = () => {
    if (!newIncident.location || !newIncident.description) {
      alert("Please enter the location and description.");
      return;
    }

    const incident = {
      id: Date.now(),
      ...newIncident,
      time: "Just now",
      status: "Active",
    };

    setIncidents((prev) => [incident, ...prev]);

    setNewIncident({
      type: "Road Blockage",
      location: "",
      severity: "Normal",
      description: "",
    });

    setShowIncidentForm(false);
  };

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">

          <div className="brand-icon">
            L
          </div>

          <div>
            <h1>LINKPURVA</h1>
            <span>SMART LOGISTICS</span>
          </div>

        </div>

        <nav className="navigation">

          {menuItems.map(([icon, name]) => (

            <button
              key={name}
              className={`nav-item ${
                activePage === name ? "active" : ""
              }`}
              onClick={() => setActivePage(name)}
            >

              <span className="nav-icon">
                {icon}
              </span>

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

        {/* TOPBAR */}

        <header className="topbar">

          <div>

            <div className="eyebrow">
              NORTH-EAST INDIA
            </div>

            <h2>
              {activePage}
            </h2>

          </div>

          <div className="top-actions">

            <button className="notification">
              ◔
            </button>

            <div className="profile">

              <div className="avatar">
                LP
              </div>

              <div>

                <strong>
                  Operations
                </strong>

                <span>
                  Control Centre
                </span>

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

                <h3>
                  Welcome to LINKPURVA
                </h3>

                <p>
                  AI-powered logistics intelligence for North-East India.
                </p>

              </div>

              <div className="live-badge">

                <span></span>

                LIVE MONITORING

              </div>

            </section>


            {/* STATS */}

            <section className="stats">

              <div className="stat-card">

                <span>
                  ACTIVE VEHICLES
                </span>

                <strong>
                  24
                </strong>

                <small>
                  ↑ 8% this week
                </small>

              </div>


              <div className="stat-card">

                <span>
                  ACTIVE ROUTES
                </span>

                <strong>
                  18
                </strong>

                <small>
                  12 optimized by AI
                </small>

              </div>


              <div className="stat-card warning">

                <span>
                  AT RISK
                </span>

                <strong>
                  05
                </strong>

                <small>
                  Requires attention
                </small>

              </div>


              <div className="stat-card danger">

                <span>
                  INCIDENTS
                </span>

                <strong>
                  02
                </strong>

                <small>
                  Last 24 hours
                </small>

              </div>

            </section>


            {/* DASHBOARD GRID */}

            <section className="dashboard-grid">

              <section className="panel">

                <div className="panel-header">

                  <div>

                    <div className="panel-label">
                      LOGISTICS ACCESSIBILITY MAP
                    </div>

                    <h3>
                      Regional Network
                    </h3>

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


              {/* AI PANEL */}

              <section className="panel ai-panel">

                <div className="panel-header">

                  <div>

                    <div className="panel-label">
                      AI RISK ANALYSIS
                    </div>

                    <h3>
                      Regional Risk
                    </h3>

                  </div>

                  <div className="ai-icon">
                    ⌁
                  </div>

                </div>


                <div className="risk-score">

                  <div className="score-circle">

                    <strong>
                      {riskScore}
                    </strong>

                    <span>
                      RISK SCORE
                    </span>

                  </div>


                  <div>

                    <div className="risk-title">
                      {riskLevel}
                    </div>

                    <p>
                      Based on weather, rainfall, road conditions and terrain
                      information.
                    </p>

                  </div>

                </div>


                <div className="recommendation">

                  <span>
                    AI RECOMMENDATION
                  </span>

                  <p>
                    Continue monitoring regional logistics conditions and use
                    alternative routes where required.
                  </p>

                  <button
                    onClick={() =>
                      setActivePage("AI Risk")
                    }
                  >
                    VIEW FULL ANALYSIS
                  </button>

                </div>

              </section>

            </section>


            {/* LOWER GRID */}

            <section className="lower-grid">

              <section className="panel">

                <div className="panel-header">

                  <div>

                    <div className="panel-label">
                      LIVE UPDATES
                    </div>

                    <h3>
                      Recent Incidents
                    </h3>

                  </div>

                  <button
                    className="view-button"
                    onClick={() =>
                      setActivePage("Incidents")
                    }
                  >
                    View all →
                  </button>

                </div>


                <div className="incident">

                  <div className="incident-icon red-icon">
                    !
                  </div>

                  <div>

                    <strong>
                      Road disruption reported
                    </strong>

                    <span>
                      NH-15 near Dibrugarh
                    </span>

                  </div>

                  <time>
                    12 min
                  </time>

                </div>


                <div className="incident">

                  <div className="incident-icon orange-icon">
                    ⚠
                  </div>

                  <div>

                    <strong>
                      Heavy rainfall alert
                    </strong>

                    <span>
                      Meghalaya logistics corridor
                    </span>

                  </div>

                  <time>
                    34 min
                  </time>

                </div>


                <div className="incident">

                  <div className="incident-icon blue-icon">
                    i
                  </div>

                  <div>

                    <strong>
                      Route conditions updated
                    </strong>

                    <span>
                      Guwahati to Shillong
                    </span>

                  </div>

                  <time>
                    1 hr
                  </time>

                </div>

              </section>


              {/* DASHBOARD SUPPLIES */}

              <section className="panel">

                <div className="panel-header">

                  <div>

                    <div className="panel-label">
                      RESOURCE STATUS
                    </div>

                    <h3>
                      Supply Availability
                    </h3>

                  </div>

                </div>


                <div className="supply-row">

                  <div>

                    <strong>
                      Medical
                    </strong>

                    <span>
                      Regional stock
                    </span>

                  </div>

                  <div className="progress">
                    <span style={{ width: "82%" }}></span>
                  </div>

                  <strong>
                    82%
                  </strong>

                </div>


                <div className="supply-row">

                  <div>

                    <strong>
                      Food
                    </strong>

                    <span>
                      Regional stock
                    </span>

                  </div>

                  <div className="progress">
                    <span style={{ width: "68%" }}></span>
                  </div>

                  <strong>
                    68%
                  </strong>

                </div>


                <div className="supply-row">

                  <div>

                    <strong>
                      Emergency
                    </strong>

                    <span>
                      Regional stock
                    </span>

                  </div>

                  <div className="progress">
                    <span style={{ width: "91%" }}></span>
                  </div>

                  <strong>
                    91%
                  </strong>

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

                <div className="eyebrow">
                  AI-PREDICTIVE ANALYSIS
                </div>

                <h3>
                  Logistics Risk Intelligence
                </h3>

                <p>
                  Analyse environmental and infrastructure factors affecting
                  logistics routes.
                </p>

              </div>

              <div className="ai-large-icon">
                ⌁
              </div>

            </div>


            <div className="risk-dashboard">

              <section className="panel big-risk-card">

                <div className="panel-label">
                  CURRENT RISK ASSESSMENT
                </div>


                <div className="big-risk-content">

                  <div
                    className="big-score-circle"
                    style={{
                      borderColor: riskColor,
                    }}
                  >

                    <strong>
                      {riskScore}
                    </strong>

                    <span>
                      OUT OF 100
                    </span>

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

                    <h4>
                      Regional Logistics Assessment
                    </h4>

                    <p>
                      LINKPURVA combines multiple environmental and
                      infrastructure indicators to estimate potential logistics
                      disruption.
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

                    <span>
                      LOW
                    </span>

                    <span>
                      MODERATE
                    </span>

                    <span>
                      HIGH
                    </span>

                  </div>

                </div>

              </section>


              <section className="panel recommendation-card">

                <div className="panel-label">
                  AI RECOMMENDATION
                </div>

                <div className="recommendation-big-icon">
                  ✦
                </div>

                <h3>

                  {riskScore < 35
                    ? "Routes are stable"
                    : riskScore < 65
                    ? "Monitor conditions"
                    : "Consider alternate routes"}

                </h3>

                <p>
                  The AI analysis recommends adjusting logistics decisions
                  according to current risk indicators.
                </p>

                <button
                  className="primary-button"
                  onClick={() =>
                    setActivePage("Route Planner")
                  }
                >
                  OPEN ROUTE PLANNER
                </button>

              </section>

            </div>


            {/* RISK FACTORS */}

            <section className="panel factors-panel">

              <div className="panel-header">

                <div>

                  <div className="panel-label">
                    LIVE RISK FACTORS
                  </div>

                  <h3>
                    Risk Parameters
                  </h3>

                </div>

                <div className="monitoring-badge">
                  ● LIVE MONITORING
                </div>

              </div>


              <div className="factor-grid">

                <div className="factor">

                  <div className="factor-top">

                    <span>
                      RAINFALL
                    </span>

                    <strong>
                      {rainfall}%
                    </strong>

                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={rainfall}
                    onChange={(e) =>
                      setRainfall(
                        Number(e.target.value)
                      )
                    }
                  />

                  <small>
                    Higher rainfall can increase route disruption.
                  </small>

                </div>


                <div className="factor">

                  <div className="factor-top">

                    <span>
                      ROAD CONDITION
                    </span>

                    <strong>
                      {roadCondition}%
                    </strong>

                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={roadCondition}
                    onChange={(e) =>
                      setRoadCondition(
                        Number(e.target.value)
                      )
                    }
                  />

                  <small>
                    Poor road conditions affect delivery reliability.
                  </small>

                </div>


                <div className="factor">

                  <div className="factor-top">

                    <span>
                      WEATHER RISK
                    </span>

                    <strong>
                      {weatherRisk}%
                    </strong>

                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={weatherRisk}
                    onChange={(e) =>
                      setWeatherRisk(
                        Number(e.target.value)
                      )
                    }
                  />

                  <small>
                    Weather events can affect logistics movement.
                  </small>

                </div>


                <div className="factor">

                  <div className="factor-top">

                    <span>
                      LANDSLIDE RISK
                    </span>

                    <strong>
                      {landslideRisk}%
                    </strong>

                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={landslideRisk}
                    onChange={(e) =>
                      setLandslideRisk(
                        Number(e.target.value)
                      )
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

                <h3>
                  Multi-factor logistics risk analysis
                </h3>

                <p>
                  LINKPURVA processes different indicators together to create a
                  single understandable logistics risk score. The final system
                  can later connect to real-time weather, road, GPS and
                  government datasets.
                </p>

              </div>


              <div className="formula">

                <span>
                  SIMPLIFIED RISK MODEL
                </span>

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

                <h3>
                  Route Planner
                </h3>

                <p>
                  Compare logistics routes and identify the most suitable
                  option.
                </p>

              </div>

              <div className="route-ai-icon">
                ⌖
              </div>

            </div>


            <div className="route-layout">

              {/* FORM */}

              <section className="panel route-form">

                <div className="panel-label">
                  PLAN A ROUTE
                </div>

                <h3>
                  Journey Details
                </h3>


                {/* SOURCE */}

                <label>
                  START LOCATION
                </label>

                <select
                  value={source}
                  onChange={(e) =>
                    setSource(e.target.value)
                  }
                >

                  <option>
                    Guwahati
                  </option>

                  <option>
                    Dibrugarh
                  </option>

                  <option>
                    Tezpur
                  </option>

                  <option>
                    Silchar
                  </option>

                </select>


                {/* DESTINATION */}

                <label>
                  DESTINATION
                </label>

                <select
                  value={destination}
                  onChange={(e) =>
                    setDestination(e.target.value)
                  }
                >

                  <option>
                    Shillong
                  </option>

                  <option>
                    Itanagar
                  </option>

                  <option>
                    Bomdila
                  </option>

                  <option>
                    Aizawl
                  </option>

                </select>


                {/* CARGO */}

                <label>
                  CARGO / SUPPLY TYPE
                </label>

                <select
                  value={cargoType}
                  onChange={(e) =>
                    setCargoType(e.target.value)
                  }
                >

                  <option>
                    Medicines & Medical Supplies
                  </option>

                  <option>
                    Food & Essential Supplies
                  </option>

                  <option>
                    Emergency Relief Materials
                  </option>

                  <option>
                    Agricultural Supplies
                  </option>

                  <option>
                    Construction Materials
                  </option>

                </select>


                {/* PRIORITY */}

                <label>
                  JOURNEY PRIORITY
                </label>

                <select
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value)
                  }
                >

                  <option>
                    Normal
                  </option>

                  <option>
                    High
                  </option>

                  <option>
                    Emergency
                  </option>

                </select>


                <button
                  className="generate-button"
                  onClick={generateRoute}
                >
                  ✦ GENERATE AI ROUTES
                </button>


                <div className="planner-note">

                  <span>
                    ✦
                  </span>

                  <p>
                    The AI compares distance, estimated time, cargo type,
                    journey priority and regional risk conditions.
                  </p>

                </div>

              </section>


              {/* RESULTS */}

              <section className="panel route-results">

                <div className="panel-header">

                  <div>

                    <div className="panel-label">
                      ROUTE COMPARISON
                    </div>

                    <h3>
                      AI Recommendations
                    </h3>

                  </div>

                  {routeGenerated && (

                    <div className="route-ready">
                      ● ROUTES READY
                    </div>

                  )}

                </div>


                {!routeGenerated ? (

                  <div className="empty-route">

                    <div>
                      ⌖
                    </div>

                    <h3>
                      Ready to plan your route
                    </h3>

                    <p>
                      Select a start location and destination, then let
                      LINKPURVA analyse the available options.
                    </p>

                  </div>

                ) : (

                  <>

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

                          <span>
                            DISTANCE
                          </span>

                          <strong>
                            104 km
                          </strong>

                        </div>


                        <div>

                          <span>
                            EST. TIME
                          </span>

                          <strong>
                            2h 35m
                          </strong>

                        </div>


                        <div>

                          <span>
                            AI SCORE
                          </span>

                          <strong>
                            92/100
                          </strong>

                        </div>

                      </div>


                      <p>
                        Recommended due to lower predicted disruption and better
                        overall route conditions.
                      </p>

                    </div>


                    {/* ALTERNATE */}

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

                          <span>
                            DISTANCE
                          </span>

                          <strong>
                            126 km
                          </strong>

                        </div>


                        <div>

                          <span>
                            EST. TIME
                          </span>

                          <strong>
                            3h 15m
                          </strong>

                        </div>


                        <div>

                          <span>
                            AI SCORE
                          </span>

                          <strong>
                            71/100
                          </strong>

                        </div>

                      </div>


                      <p>
                        An alternative option when the recommended route is
                        unavailable.
                      </p>

                    </div>


                    {/* INSIGHT */}

                    <div className="ai-route-explanation">

                      <span>
                        AI ROUTE INSIGHT
                      </span>

                      <p>
                        The recommended route currently provides the best
                        balance between travel time and predicted logistics
                        risk for {cargoType} with {priority.toLowerCase()} priority.
                      </p>

                    </div>

                  </>

                )}

              </section>

            </div>


            {/* MAP */}

            {routeGenerated && (

              <section className="panel route-map-panel">

                <div className="panel-header">

                  <div>

                    <div className="panel-label">
                      LIVE MAP
                    </div>

                    <h3>
                      Route Visualization
                    </h3>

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

          <section className="coming-soon">

            <div>
              ◉
            </div>

            <h3>
              Vehicle Tracking
            </h3>

            <p>
              Vehicle tracking and GPS monitoring will be connected with live
              fleet data in the next development phase.
            </p>

          </section>

        )}


        {/* ===================================================== */}
        {/* INCIDENTS */}
        {/* ===================================================== */}

        {activePage === "Incidents" && (

          <section className="incidents-page">

            <div className="risk-page-header">

              <div>

                <div className="eyebrow">
                  FIELD INCIDENT MANAGEMENT
                </div>

                <h3>
                  Incidents & Reports
                </h3>

                <p>
                  Monitor disruptions and report incidents affecting logistics
                  operations.
                </p>

              </div>


              <button
                className="primary-button"
                onClick={() =>
                  setShowIncidentForm(
                    !showIncidentForm
                  )
                }
              >
                + REPORT INCIDENT
              </button>

            </div>


            {/* REPORT FORM */}

            {showIncidentForm && (

              <section className="panel incident-form-panel">

                <div className="panel-label">
                  NEW INCIDENT REPORT
                </div>

                <h3>
                  Report a Logistics Incident
                </h3>


                <div className="incident-form-grid">

                  <div>

                    <label>
                      INCIDENT TYPE
                    </label>

                    <select
                      value={newIncident.type}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          type: e.target.value,
                        })
                      }
                    >

                      <option>
                        Road Blockage
                      </option>

                      <option>
                        Landslide
                      </option>

                      <option>
                        Heavy Rainfall
                      </option>

                      <option>
                        Vehicle Breakdown
                      </option>

                      <option>
                        Supply Shortage
                      </option>

                      <option>
                        Other
                      </option>

                    </select>

                  </div>


                  <div>

                    <label>
                      SEVERITY
                    </label>

                    <select
                      value={newIncident.severity}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          severity: e.target.value,
                        })
                      }
                    >

                      <option>
                        Normal
                      </option>

                      <option>
                        High
                      </option>

                      <option>
                        Emergency
                      </option>

                    </select>

                  </div>


                  <div className="full-field">

                    <label>
                      LOCATION
                    </label>

                    <input
                      type="text"
                      placeholder="Enter incident location"
                      value={newIncident.location}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          location: e.target.value,
                        })
                      }
                    />

                  </div>


                  <div className="full-field">

                    <label>
                      DESCRIPTION
                    </label>

                    <textarea
                      placeholder="Describe what happened..."
                      value={newIncident.description}
                      onChange={(e) =>
                        setNewIncident({
                          ...newIncident,
                          description: e.target.value,
                        })
                      }
                    ></textarea>

                  </div>

                </div>


                <button
                  className="generate-button"
                  onClick={reportIncident}
                >
                  SUBMIT INCIDENT REPORT
                </button>

              </section>

            )}


            {/* INCIDENT LIST */}

            <section className="panel">

              <div className="panel-header">

                <div>

                  <div className="panel-label">
                    LIVE INCIDENT FEED
                  </div>

                  <h3>
                    Reported Incidents
                  </h3>

                </div>


                <select
                  className="incident-filter"
                  value={incidentFilter}
                  onChange={(e) =>
                    setIncidentFilter(
                      e.target.value
                    )
                  }
                >

                  <option>
                    All
                  </option>

                  <option>
                    Normal
                  </option>

                  <option>
                    High
                  </option>

                  <option>
                    Emergency
                  </option>

                </select>

              </div>


              <div className="incident-list">

                {incidents
                  .filter(
                    (incident) =>
                      incidentFilter === "All" ||
                      incident.severity ===
                        incidentFilter
                  )
                  .map((incident) => (

                    <div
                      className="incident-card"
                      key={incident.id}
                    >

                      <div
                        className={`incident-icon ${
                          incident.severity ===
                          "Emergency"
                            ? "red-icon"
                            : incident.severity ===
                              "High"
                            ? "orange-icon"
                            : "blue-icon"
                        }`}
                      >
                        !
                      </div>


                      <div className="incident-main">

                        <div className="incident-card-top">

                          <strong>
                            {incident.type}
                          </strong>

                          <span
                            className={`severity-badge ${incident.severity.toLowerCase()}`}
                          >
                            {incident.severity}
                          </span>

                        </div>


                        <span className="incident-location">
                          📍 {incident.location}
                        </span>


                        <p>
                          {incident.description}
                        </p>


                        <div className="incident-meta">

                          <span>
                            {incident.time}
                          </span>

                          <span>
                            •
                          </span>

                          <span>
                            {incident.status}
                          </span>

                        </div>

                      </div>

                    </div>

                  ))}

              </div>

            </section>

          </section>

        )}


        {/* ===================================================== */}
        {/* SUPPLIES */}
        {/* ===================================================== */}

        {activePage === "Supplies" && (

          <section className="supplies-page">

            <div className="risk-page-header">

              <div>

                <div className="eyebrow">
                  REGIONAL RESOURCE MANAGEMENT
                </div>

                <h3>
                  Supply Availability
                </h3>

                <p>
                  Monitor essential supplies available across the logistics
                  network.
                </p>

              </div>


              <div className="ai-large-icon">
                ▣
              </div>

            </div>


            {/* SUPPLY STATS */}

            <section className="stats">

              <div className="stat-card">

                <span>
                  TOTAL CATEGORIES
                </span>

                <strong>
                  {supplies.length}
                </strong>

                <small>
                  Tracked resources
                </small>

              </div>


              <div className="stat-card">

                <span>
                  HEALTHY STOCK
                </span>

                <strong>
                  {
                    supplies.filter(
                      (item) =>
                        item.stock >= 70
                    ).length
                  }
                </strong>

                <small>
                  Above 70%
                </small>

              </div>


              <div className="stat-card warning">

                <span>
                  LOW STOCK
                </span>

                <strong>
                  {
                    supplies.filter(
                      (item) =>
                        item.stock >= 40 &&
                        item.stock < 70
                    ).length
                  }
                </strong>

                <small>
                  Requires monitoring
                </small>

              </div>


              <div className="stat-card danger">

                <span>
                  CRITICAL
                </span>

                <strong>
                  {
                    supplies.filter(
                      (item) =>
                        item.stock < 40
                    ).length
                  }
                </strong>

                <small>
                  Requires attention
                </small>

              </div>

            </section>


            {/* SUPPLY INVENTORY */}

            <section className="panel">

              <div className="panel-header">

                <div>

                  <div className="panel-label">
                    RESOURCE INVENTORY
                  </div>

                  <h3>
                    Regional Supply Status
                  </h3>

                </div>


                <div className="monitoring-badge">
                  ● LIVE MONITORING
                </div>

              </div>


              <div className="supply-list">

                {supplies.map((item) => {

                  const status =
                    item.stock >= 70
                      ? "AVAILABLE"
                      : item.stock >= 40
                      ? "LOW STOCK"
                      : "CRITICAL";

                  return (

                    <div
                      className="supply-card"
                      key={item.name}
                    >

                      <div className="supply-info">

                        <div className="supply-icon">
                          ▣
                        </div>

                        <div>

                          <strong>
                            {item.name}
                          </strong>

                          <span>
                            {item.category} supplies
                          </span>

                        </div>

                      </div>


                      <div className="supply-progress-area">

                        <div className="supply-progress">

                          <span
                            style={{
                              width: `${item.stock}%`,
                            }}
                          ></span>

                        </div>

                        <strong>
                          {item.stock}%
                        </strong>

                      </div>


                      <div
                        className={`supply-status ${
                          item.stock >= 70
                            ? "available"
                            : item.stock >= 40
                            ? "low"
                            : "critical"
                        }`}
                      >
                        {status}
                      </div>

                    </div>

                  );

                })}

              </div>

            </section>


            {/* RESOURCE INTELLIGENCE */}

            <section className="risk-explanation">

              <div>

                <div className="panel-label">
                  RESOURCE INTELLIGENCE
                </div>

                <h3>
                  Supply-aware logistics planning
                </h3>

                <p>
                  LINKPURVA monitors regional supply availability so that
                  logistics teams can prioritize essential resources and
                  respond to shortages before they affect critical deliveries.
                </p>

              </div>


              <div className="formula">

                <span>
                  PRIORITY MODEL
                </span>

                <strong>
                  Need + Stock + Risk
                </strong>

                <small>
                  Low-stock resources receive higher operational attention.
                </small>

              </div>

            </section>

          </section>

        )}

      </main>

    </div>
  );
}

export default App;