
import { useEffect, useState } from "react";
import "./App.css";

const translations = {
  English: {
    tagline: "Smart food. Less waste. More impact.",
    kitchen: "Kitchen Mode",
    processing: "Processing Unit Mode",
    dashboard: "Dashboard",
    optOut: "Meal Opt-out",
    surplus: "Log Surplus",
    safety: "Safety Check",
    ngo: "NGO Matching",
    impact: "Impact",
    demand: "Predicted Demand",
    planned: "Planned Quantity",
    surplusFood: "Estimated Surplus",
    cookLess: "Cook less by",
    meals: "Meals saved",
    secondBatch: "Second batch needed?",
    yes: "Yes, prepare",
    no: "Not needed",
    today: "Today's Kitchen Overview",
    optTitle: "Skip a Meal",
    optDesc: "Tell the kitchen if you will not be eating a meal.",
    meal: "Select meal",
    cutoff: "Cutoff time: 8:00 AM",
    submit: "Confirm Opt-out",
    success: "Your meal opt-out has been recorded!",
    surplusTitle: "Surplus Food Details",
    quantity: "Quantity (kg)",
    foodType: "Food type",
    time: "Prepared time",
    temperature: "Temperature (°C)",
    check: "Check Food Safety",
    safe: "Passed initial safety checks",
    unsafe: "Requires staff verification",
    log: "Log Surplus",
    match: "Nearby NGO Partners",
    pickup: "Pickup time",
    capacity: "Capacity",
    impactTitle: "Our Environmental Impact",
    kgSaved: "Food donated (kg)",
    donated: "Meals donated",
    emissions: "Emissions avoided (kg CO₂)",
    home: "Home",
    back: "Back to dashboard",
    choose: "Choose a mode to get started",
    unitTitle: "Processing Unit Dashboard",
    batches: "Surplus batches",
    available: "Available for donation",
    staff: "Verified by staff",
    verified: "Mark as verified",
    language: "ಕನ್ನಡ",
  },
  Kannada: {
    tagline: "ಉತ್ತಮ ಆಹಾರ. ಕಡಿಮೆ ವ್ಯರ್ಥ. ಹೆಚ್ಚಿನ ಪರಿಣಾಮ.",
    kitchen: "ಅಡುಗೆಮನೆ ಮೋಡ್",
    processing: "ಸಂಸ್ಕರಣಾ ಘಟಕ ಮೋಡ್",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    optOut: "ಊಟ ರದ್ದು",
    surplus: "ಉಳಿದ ಆಹಾರ ದಾಖಲಿಸಿ",
    safety: "ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ",
    ngo: "NGO ಹೊಂದಾಣಿಕೆ",
    impact: "ಪರಿಣಾಮ",
    demand: "ಊಹಿಸಿದ ಬೇಡಿಕೆ",
    planned: "ಯೋಜಿತ ಪ್ರಮಾಣ",
    surplusFood: "ಅಂದಾಜು ಉಳಿಕೆ",
    cookLess: "ಕಡಿಮೆ ಬೇಯಿಸಿ",
    meals: "ಉಳಿಸಿದ ಊಟಗಳು",
    secondBatch: "ಎರಡನೇ ಬ್ಯಾಚ್ ಅಗತ್ಯವಿದೆಯೇ?",
    yes: "ಹೌದು, ತಯಾರಿಸಿ",
    no: "ಅಗತ್ಯವಿಲ್ಲ",
    today: "ಇಂದಿನ ಅಡುಗೆಮನೆ ಮಾಹಿತಿ",
    optTitle: "ಊಟವನ್ನು ರದ್ದುಮಾಡಿ",
    optDesc: "ನೀವು ಊಟ ಮಾಡುವುದಿಲ್ಲದಿದ್ದರೆ ಅಡುಗೆಮನೆಗೆ ತಿಳಿಸಿ.",
    meal: "ಊಟ ಆಯ್ಕೆಮಾಡಿ",
    cutoff: "ಕೊನೆಯ ಸಮಯ: ಬೆಳಿಗ್ಗೆ 8:00",
    submit: "ರದ್ದುಮಾಡಿ",
    success: "ನಿಮ್ಮ ಊಟ ರದ್ದು ದಾಖಲಿಸಲಾಗಿದೆ!",
    surplusTitle: "ಉಳಿದ ಆಹಾರದ ವಿವರಗಳು",
    quantity: "ಪ್ರಮಾಣ (ಕೆಜಿ)",
    foodType: "ಆಹಾರದ ವಿಧ",
    time: "ತಯಾರಿಸಿದ ಸಮಯ",
    temperature: "ತಾಪಮಾನ (°C)",
    check: "ಆಹಾರ ಸುರಕ್ಷತೆ ಪರಿಶೀಲಿಸಿ",
    safe: "ಆರಂಭಿಕ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ",
    unsafe: "ಸಿಬ್ಬಂದಿ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ",
    log: "ಉಳಿದ ಆಹಾರ ದಾಖಲಿಸಿ",
    match: "ಹತ್ತಿರದ NGO ಪಾಲುದಾರರು",
    pickup: "ಪಿಕಪ್ ಸಮಯ",
    capacity: "ಸಾಮರ್ಥ್ಯ",
    impactTitle: "ನಮ್ಮ ಪರಿಸರದ ಮೇಲೆ ಪರಿಣಾಮ",
    kgSaved: "ದಾನ ಮಾಡಿದ ಆಹಾರ (ಕೆಜಿ)",
    donated: "ದಾನ ಮಾಡಿದ ಊಟಗಳು",
    emissions: "ತಪ್ಪಿಸಿದ ಹೊರಸೂಸುವಿಕೆ (ಕೆಜಿ CO₂)",
    home: "ಮುಖಪುಟ",
    back: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    choose: "ಪ್ರಾರಂಭಿಸಲು ಮೋಡ್ ಆಯ್ಕೆಮಾಡಿ",
    unitTitle: "ಸಂಸ್ಕರಣಾ ಘಟಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    batches: "ಉಳಿದ ಆಹಾರದ ಬ್ಯಾಚ್‌ಗಳು",
    available: "ದಾನಕ್ಕೆ ಲಭ್ಯವಿದೆ",
    staff: "ಸಿಬ್ಬಂದಿಯಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
    verified: "ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    language: "English",
  },
};

const API_URL = "https://zeroplate-backend-hykm.onrender.com";

function getLocalDate() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60000)
    .toISOString()
    .slice(0, 10);
}

export default function App() {
  const [language, setLanguage] = useState("English");
  const [mode, setMode] = useState("");
  const [page, setPage] = useState("dashboard");

  const [meal, setMeal] = useState("Lunch");
  const [optedOut, setOptedOut] = useState(false);
  const [secondBatch, setSecondBatch] = useState(false);

  const [quantity, setQuantity] = useState("");
  const [foodType, setFoodType] = useState("Rice");
  const [temperature, setTemperature] = useState("");
  const [preparedTime, setPreparedTime] = useState("");
  const [safetyResult, setSafetyResult] = useState("");
  const [logged, setLogged] = useState(false);
  const [verified, setVerified] = useState(false);
  const [batchId, setBatchId] = useState(null);
  const [batchQuantity, setBatchQuantity] = useState(0);

  const [attendanceCount, setAttendanceCount] = useState("300");
  const [menuName, setMenuName] = useState("Rice_Dal");
  const [mealDate, setMealDate] = useState(getLocalDate());
  const [plannedQuantity, setPlannedQuantity] = useState("320");
  const [pastWaste, setPastWaste] = useState("8");
  const [isHoliday, setIsHoliday] = useState(false);
  const [isExamDay, setIsExamDay] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const [matches, setMatches] = useState([]);
  const [selectedNgoId, setSelectedNgoId] = useState("");
  const [donationQuantity, setDonationQuantity] = useState("");
  const [mealsDonated, setMealsDonated] = useState("");
  const [donationResult, setDonationResult] = useState(null);

  const [impact, setImpact] = useState(null);
  const [apiStatus, setApiStatus] = useState("Backend not checked");

  const t = translations[language];

  async function sendToBackend(endpoint, data, method = "POST") {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers: { "Content-Type": "application/json" },
        ...(data ? { body: JSON.stringify(data) } : {}),
      });

      const result = await response.json();

      if (!response.ok) {
        const detail = typeof result.detail === "string"
          ? result.detail
          : JSON.stringify(result.detail || "API request failed");
        throw new Error(detail);
      }

      setApiStatus("Connected to backend");
      return result;
    } catch (error) {
      console.error("Backend request failed:", error);
      setApiStatus("Backend connection failed");
      alert(`Backend request failed: ${error.message}`);
      return null;
    }
  }

  async function submitOptOut() {
    const result = await sendToBackend("/meal-opt-outs", {
      opt_out_date: getLocalDate(),
      meal_type: meal,
      student_reference: "DEMO_STUDENT_001",
    });

    if (result) setOptedOut(true);
  }

  async function runPrediction() {
    if (
      attendanceCount === "" ||
      Number(attendanceCount) < 0 ||
      !menuName.trim() ||
      !mealDate ||
      Number(plannedQuantity) <= 0 ||
      Number(pastWaste) < 0
    ) {
      alert("Please enter valid values for all prediction fields.");
      return;
    }

    const result = await sendToBackend("/predict-demand", {
      attendance_count: Number(attendanceCount),
      menu_name: menuName,
      meal_date: mealDate,
      is_holiday: isHoliday,
      is_exam_day: isExamDay,
      past_waste_kg: Number(pastWaste),
      planned_quantity_kg: Number(plannedQuantity),
    });

    if (result) setPrediction(result);
  }

  function checkSafety() {
    if (Number(quantity) <= 0 || temperature === "" || !preparedTime) {
      alert("Enter quantity, preparation time and temperature first.");
      return;
    }

    setSafetyResult("pending");
    alert(
      "Details are ready for staff review. This system does not automatically approve food safety."
    );
  }

  async function logSurplus() {
    if (Number(quantity) <= 0) {
      alert("Enter a valid surplus quantity.");
      return;
    }

    const result = await sendToBackend("/surplus-batches", {
      batch_date: getLocalDate(),
      food_name: foodType,
      food_type: foodType.toLowerCase(),
      quantity_kg: Number(quantity),
      prepared_at: preparedTime
        ? new Date(preparedTime).toISOString()
        : null,
      temperature_c: temperature === "" ? null : Number(temperature),
      handling_notes:
        "Submitted from React demo; staff verification required",
    });

    if (result) {
      setBatchId(result.batch_id);
      setBatchQuantity(result.quantity_kg);
      setLogged(true);
      setVerified(false);
      setMatches([]);
      setDonationResult(null);
      setDonationQuantity(String(result.quantity_kg));
      setSafetyResult("pending");
    }
  }

  async function loadMatches(id = batchId) {
    if (!id) {
      setMatches([]);
      return;
    }

    const result = await sendToBackend(
      `/surplus-batches/${id}/ngo-matches`,
      null,
      "GET"
    );

    if (result) {
      setMatches(result.matches || []);
      if (result.matches?.length) {
        setSelectedNgoId(String(result.matches[0].ngo_id));
      }
    }
  }

  async function handleVerify() {
    if (!batchId) {
      alert("Please log a surplus batch first.");
      return;
    }

    if (
      !window.confirm(
        "Confirm that an authorized staff member has reviewed this batch and approved it?"
      )
    ) {
      return;
    }

    const result = await sendToBackend(
      `/surplus-batches/${batchId}/verify?approved=true`,
      null
    );

    if (result) {
      setVerified(true);
      await loadMatches(batchId);
      alert("Staff verification decision recorded.");
    }
  }

  async function recordDonation() {
    if (!batchId || !selectedNgoId) {
      alert("Select a matched NGO first.");
      return;
    }

    if (!verified) {
      alert("Human safety verification is required first.");
      return;
    }

    const amount = Number(donationQuantity);
    const meals = Number(mealsDonated);

    if (
      amount <= 0 ||
      amount > batchQuantity ||
      meals < 0 ||
      donationQuantity === "" ||
      mealsDonated === ""
    ) {
      alert("Enter a valid donation quantity and meals count.");
      return;
    }

    const result = await sendToBackend("/donations", {
      batch_id: Number(batchId),
      ngo_id: Number(selectedNgoId),
      quantity_kg: amount,
      meals_donated: meals,
    });

    if (result) {
      setDonationResult(result);
      await loadImpact();
      alert("Donation record successfully saved in the database.");
    }
  }

  async function loadImpact() {
    const result = await sendToBackend(
      "/dashboard/impact",
      null,
      "GET"
    );

    if (result) setImpact(result);
  }

  useEffect(() => {
    if (page === "impact") {
      loadImpact();
    }

    if (page === "ngo" && batchId && verified && matches.length === 0) {
      loadMatches(batchId);
    }
  }, [page, batchId, verified]);

  const navItems = [
    ["dashboard", t.dashboard],
    ["optOut", t.optOut],
    ["surplus", t.surplus],
    ["safety", t.safety],
    ["ngo", t.ngo],
    ["impact", t.impact],
  ];

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setPage("dashboard")}>
          <img src="/logo.png" alt="ZeroPlate Logo" className="brand-icon" />
          <span>
            <strong>ZeroPlate</strong>
            <small>{t.tagline}</small>
          </span>
        </button>

        <div className="top-actions">
          <span className="api-status">
            <span className="status-dot" />
            {apiStatus}
          </span>
          <button
            className="language-btn"
            onClick={() =>
              setLanguage(language === "English" ? "Kannada" : "English")
            }
          >
            {t.language}
          </button>
        </div>
      </header>

      {!mode ? (
        <main className="welcome">
          <div className="welcome-content">
            <span className="eyebrow">SUSTAINABLE FOOD MANAGEMENT</span>
            <h1>
              Every meal counts.
              <br />
              <span>Every plate matters.</span>
            </h1>
            <p>{t.choose}</p>

            <div className="mode-cards">
              <button
                className="mode-card"
                onClick={() => setMode("kitchen")}
              >
                <span className="mode-icon">🍲</span>
                <h2>{t.kitchen}</h2>
                <p>Predict demand and prevent food waste at the source.</p>
                <span className="card-link">Open dashboard →</span>
              </button>

              <button
                className="mode-card"
                onClick={() => setMode("processing")}
              >
                <span className="mode-icon">🏭</span>
                <h2>{t.processing}</h2>
                <p>
                  Log surplus batches and connect them with NGO partners.
                </p>
                <span className="card-link">Open dashboard →</span>
              </button>
            </div>
          </div>
        </main>
      ) : (
        <div className="layout">
          <aside className="sidebar">
            <div className="side-heading">
              <span>{mode === "kitchen" ? "🍲" : "🏭"}</span>
              <div>
                <strong>
                  {mode === "kitchen" ? t.kitchen : t.processing}
                </strong>
                <small>ZeroPlate Management</small>
              </div>
            </div>

            <nav>
              {navItems.map(([key, label]) => (
                <button
                  key={key}
                  className={`nav-item ${page === key ? "active" : ""}`}
                  onClick={() => setPage(key)}
                >
                  {label}
                </button>
              ))}
            </nav>

            <button className="home-link" onClick={() => setMode("")}>
              ← {t.home}
            </button>
          </aside>

          <main className="main-content">
            <div className="page-heading">
              <div>
                <span className="eyebrow">
                  ZERO PLATE / {mode.toUpperCase()}
                </span>
                <h1>
                  {page === "dashboard"
                    ? mode === "kitchen"
                      ? t.today
                      : t.unitTitle
                    : t[page] || t.dashboard}
                </h1>
                <p>Manage food efficiently. Make every meal count.</p>
              </div>
              <span className="date-label">
                {new Date().toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>

            {page === "dashboard" && (
              <>
                <div className="metric-grid">
                  <Metric
                    title={t.demand}
                    value={prediction?.predicted_demand_kg ?? "—"}
                    unit="kg"
                    icon="👥"
                  />
                  <Metric
                    title={t.planned}
                    value={prediction?.planned_quantity_kg ?? "—"}
                    unit="kg"
                    icon="🍽️"
                  />
                  <Metric
                    title={t.surplusFood}
                    value={prediction?.estimated_surplus_kg ?? "—"}
                    unit="kg"
                    icon="♻️"
                  />
                  <Metric
                    title={t.meals}
                    value={attendanceCount || "—"}
                    unit="attendance input"
                    icon="💚"
                  />
                </div>

                <div className="content-grid">
                  <section className="panel forecast-panel">
                    <div className="panel-heading">
                      <div>
                        <span className="eyebrow">AI FORECAST</span>
                        <h2>Today's Meal Forecast</h2>
                      </div>
                      <span className="pill green">
                        {prediction ? "Prediction received" : "Ready for input"}
                      </span>
                    </div>

                    <p className="muted">
                      Enter kitchen information to get an estimate from the
                      trained demand prediction model.
                    </p>

                    <div className="form-body">
                      <label>Expected attendance</label>
                      <input
                        type="number"
                        min="0"
                        value={attendanceCount}
                        onChange={(e) => setAttendanceCount(e.target.value)}
                      />

                      <label>Menu name</label>
                      <input
                        value={menuName}
                        onChange={(e) => setMenuName(e.target.value)}
                        placeholder="e.g. Rice_Dal"
                      />

                      <label>Meal date</label>
                      <input
                        type="date"
                        value={mealDate}
                        onChange={(e) => setMealDate(e.target.value)}
                      />

                      <label>Planned quantity (kg)</label>
                      <input
                        type="number"
                        min="0.1"
                        value={plannedQuantity}
                        onChange={(e) => setPlannedQuantity(e.target.value)}
                      />

                      <label>Past waste (kg)</label>
                      <input
                        type="number"
                        min="0"
                        value={pastWaste}
                        onChange={(e) => setPastWaste(e.target.value)}
                      />

                      <label>
                        <input
                          type="checkbox"
                          checked={isHoliday}
                          onChange={(e) => setIsHoliday(e.target.checked)}
                        />
                        {" "}Holiday
                      </label>

                      <label>
                        <input
                          type="checkbox"
                          checked={isExamDay}
                          onChange={(e) => setIsExamDay(e.target.checked)}
                        />
                        {" "}Exam day
                      </label>

                      <button className="primary-btn" onClick={runPrediction}>
                        Predict Meal Demand
                      </button>
                    </div>

                    {prediction && (
                      <div className="success-box">
                        Estimated demand: {prediction.predicted_demand_kg} kg.
                        Estimated surplus: {prediction.estimated_surplus_kg ?? "Not calculated"} kg.
                      </div>
                    )}

                    <p className="muted">
                      Model estimates are based on demonstration training
                      data. Validate predictions against actual kitchen
                      records before operational use.
                    </p>
                  </section>

                  <section className="panel batch-panel">
                    <span className="eyebrow">SERVICE-TIME ALERT</span>
                    <h2>{t.secondBatch}</h2>
                    <p className="muted">
                      Check demand before preparing the next batch.
                    </p>

                    <div className="batch-buttons">
                      <button
                        className="primary-btn"
                        onClick={() => setSecondBatch(true)}
                      >
                        {t.yes}
                      </button>
                      <button
                        className="secondary-btn"
                        onClick={() => setSecondBatch(false)}
                      >
                        {t.no}
                      </button>
                    </div>

                    <div
                      className={`alert-box ${
                        secondBatch ? "alert-orange" : "alert-green"
                      }`}
                    >
                      {secondBatch
                        ? "Second batch required. Notify kitchen staff."
                        : "Second batch not required."}
                    </div>
                  </section>
                </div>

                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">QUICK ACTIONS</span>
                      <h2>Manage today's meals</h2>
                    </div>
                  </div>

                  <div className="quick-grid">
                    <QuickAction
                      icon="📝"
                      title={t.optOut}
                      desc="Record skipped meals"
                      onClick={() => setPage("optOut")}
                    />
                    <QuickAction
                      icon="♻️"
                      title={t.surplus}
                      desc="Record remaining food"
                      onClick={() => setPage("surplus")}
                    />
                    <QuickAction
                      icon="🛡️"
                      title={t.safety}
                      desc="Check food safety"
                      onClick={() => setPage("safety")}
                    />
                    <QuickAction
                      icon="🤝"
                      title={t.ngo}
                      desc="Find donation partners"
                      onClick={() => setPage("ngo")}
                    />
                  </div>
                </section>
              </>
            )}

            {page === "optOut" && (
              <section className="panel form-panel">
                <span className="eyebrow">STUDENT MEAL MANAGEMENT</span>
                <h2>{t.optTitle}</h2>
                <p className="muted">{t.optDesc}</p>

                {optedOut ? (
                  <div className="success-box">✓ {t.success}</div>
                ) : (
                  <div className="form-body">
                    <label>{t.meal}</label>
                    <select
                      value={meal}
                      onChange={(e) => setMeal(e.target.value)}
                    >
                      <option>Breakfast</option>
                      <option>Lunch</option>
                      <option>Dinner</option>
                    </select>
                    <p className="cutoff">{t.cutoff}</p>
                    <button className="primary-btn" onClick={submitOptOut}>
                      {t.submit}
                    </button>
                  </div>
                )}
              </section>
            )}

            {page === "surplus" && (
              <section className="panel form-panel">
                <span className="eyebrow">FOOD REDISTRIBUTION</span>
                <h2>{t.surplusTitle}</h2>
                <p className="muted">
                  Record leftover food for staff review and donation matching.
                </p>

                <div className="form-body">
                  <label>{t.quantity}</label>
                  <input
                    type="number"
                    min="0.1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 12"
                  />

                  <label>{t.foodType}</label>
                  <select
                    value={foodType}
                    onChange={(e) => setFoodType(e.target.value)}
                  >
                    <option>Rice</option>
                    <option>Chapati</option>
                    <option>Vegetables</option>
                    <option>Dal</option>
                    <option>Other</option>
                  </select>

                  <label>{t.time}</label>
                  <input
                    type="datetime-local"
                    value={preparedTime}
                    onChange={(e) => setPreparedTime(e.target.value)}
                  />

                  <label>{t.temperature}</label>
                  <input
                    type="number"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    placeholder="e.g. 4"
                  />

                  <button className="primary-btn" onClick={checkSafety}>
                    {t.check}
                  </button>

                  {safetyResult && (
                    <div className="warning-box">
                      Staff verification required. This is not an automated
                      safety approval.
                    </div>
                  )}

                  <button className="secondary-btn" onClick={logSurplus}>
                    {t.log}
                  </button>

                  {logged && (
                    <div className="success-box">
                      Batch #{batchId} recorded for staff review.
                    </div>
                  )}
                </div>
              </section>
            )}

            {page === "safety" && (
              <section className="panel form-panel">
                <span className="eyebrow">FOOD SAFETY</span>
                <h2>{t.safety}</h2>
                <p className="muted">
                  Staff must review the batch and make the final safety
                  decision before donation.
                </p>

                <div className="safety-list">
                  <div>
                    <span>✓</span>
                    <div>
                      <strong>Batch details</strong>
                      <p>Quantity, food type and preparation time recorded.</p>
                    </div>
                  </div>
                  <div>
                    <span>✓</span>
                    <div>
                      <strong>Temperature check</strong>
                      <p>Recorded temperature is available for staff review.</p>
                    </div>
                  </div>
                  <div>
                    <span>!</span>
                    <div>
                      <strong>Staff verification</strong>
                      <p>Final approval is required before donation.</p>
                    </div>
                  </div>
                </div>

                {batchId ? (
                  <p className="muted">
                    Current batch: #{batchId}
                  </p>
                ) : (
                  <p className="warning-box">
                    Log a surplus batch before requesting verification.
                  </p>
                )}

                <button
                  className="primary-btn"
                  onClick={handleVerify}
                  disabled={!batchId || verified}
                >
                  {verified ? "Verification recorded" : t.verified}
                </button>

                {verified && (
                  <div className="success-box">
                    Staff verification decision recorded for batch #{batchId}.
                  </div>
                )}
              </section>
            )}

            {page === "ngo" && (
              <section className="panel">
                <span className="eyebrow">SUSTAINABLE REDISTRIBUTION</span>
                <h2>{t.match}</h2>

                {!batchId ? (
                  <p className="warning-box">
                    First log a surplus batch and complete staff verification
                    to find matching NGOs.
                  </p>
                ) : !verified ? (
                  <p className="warning-box">
                    Batch #{batchId} is waiting for human safety verification.
                  </p>
                ) : (
                  <>
                    <p className="muted">
                      Live matches returned by the ZeroPlate backend for batch
                      #{batchId}. Confirm pickup details directly with the NGO.
                    </p>

                    <button
                      className="secondary-btn"
                      onClick={() => loadMatches(batchId)}
                    >
                      Refresh NGO Matches
                    </button>

                    {matches.length === 0 ? (
                      <p className="muted">
                        No active NGO matches were returned. Check registered
                        NGO records in the backend.
                      </p>
                    ) : (
                      <div className="ngo-grid">
                        {matches.map((ngo) => (
                          <div className="ngo-card" key={ngo.ngo_id}>
                            <span className="ngo-icon">🤝</span>
                            <h3>{ngo.name}</h3>
                            <p>📍 {ngo.address}</p>
                            <p>
                              🍱 {t.capacity}: {ngo.capacity_kg} kg
                            </p>
                            <p>
                              📏 Distance: {ngo.distance_km == null
                                ? "Not available"
                                : `${ngo.distance_km} km`}
                            </p>
                            <p>
                              📞 {ngo.phone || "Contact details unavailable"}
                            </p>
                            <p className="muted">{ngo.note}</p>
                            <label>
                              <input
                                type="radio"
                                name="selectedNgo"
                                value={String(ngo.ngo_id)}
                                checked={
                                  selectedNgoId === String(ngo.ngo_id)
                                }
                                onChange={(e) =>
                                  setSelectedNgoId(e.target.value)
                                }
                              />
                              {" "}Select this NGO
                            </label>
                          </div>
                        ))}
                      </div>
                    )}

                    {matches.length > 0 && (
                      <div className="form-body">
                        <h2>Record Donation</h2>

                        <label>Donation quantity (kg)</label>
                        <input
                          type="number"
                          min="0.1"
                          max={batchQuantity}
                          value={donationQuantity}
                          onChange={(e) =>
                            setDonationQuantity(e.target.value)
                          }
                        />

                        <label>Number of meals donated</label>
                        <input
                          type="number"
                          min="0"
                          value={mealsDonated}
                          onChange={(e) =>
                            setMealsDonated(e.target.value)
                          }
                          placeholder="Enter actual or demo meal count"
                        />

                        <button
                          className="primary-btn"
                          onClick={recordDonation}
                        >
                          Record Donation
                        </button>
                      </div>
                    )}

                    {donationResult && (
                      <div className="success-box">
                        Donation record #{donationResult.id} saved:
                        {" "}{donationResult.quantity_kg} kg.
                        {" "}This records a donation in the demo database; it
                        does not confirm physical delivery.
                      </div>
                    )}
                  </>
                )}
              </section>
            )}

            {page === "impact" && (
              <section className="panel">
                <span className="eyebrow">SUSTAINABILITY REPORT</span>
                <h2>{t.impactTitle}</h2>

                <button className="secondary-btn" onClick={loadImpact}>
                  Refresh Impact Data
                </button>

                <div className="metric-grid impact-grid">
                  <Metric
                    title={t.kgSaved}
                    value={impact ? impact.food_donated_kg : "—"}
                    unit="kg"
                    icon="♻️"
                  />
                  <Metric
                    title={t.donated}
                    value={impact ? impact.meals_donated : "—"}
                    unit="meals"
                    icon="🍱"
                  />
                  <Metric
                    title={t.emissions}
                    value={
                      impact?.emissions_avoided_kg_co2e == null
                        ? "—"
                        : impact.emissions_avoided_kg_co2e
                    }
                    unit="not configured"
                    icon="🌍"
                  />
                </div>

                {impact && (
                  <>
                    <p className="muted">
                      Recorded food waste: {impact.recorded_waste_kg} kg.
                    </p>
                    <p className="muted">{impact.emissions_note}</p>
                  </>
                )}

                {!impact && (
                  <p className="muted">
                    Impact figures will appear here after the backend responds.
                  </p>
                )}
              </section>
            )}
          </main>
        </div>
      )}
    </div>
  );
}

function Metric({ title, value, unit, icon }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{title}</span>
        <span className="metric-icon">{icon}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-unit">{unit}</div>
    </div>
  );
}

function QuickAction({ icon, title, desc, onClick }) {
  return (
    <button className="quick-action" onClick={onClick}>
      <span className="quick-icon">{icon}</span>
      <strong>{title}</strong>
      <small>{desc}</small>
      <span className="quick-arrow">→</span>
    </button>
  );
}
