import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "healthtrack_csci426_app_v1";

const DEFAULT_GOALS = {
  calorieTarget: 2200,
  proteinTarget: 150,
  carbsTarget: 230,
  fatTarget: 70,
  waterTarget: 8,
  stepsTarget: 10000,
  activeMinutesTarget: 45,
};

const INITIAL_MEALS = [
  { id: 1, name: "Greek Yogurt Berry Bowl", category: "Breakfast", calories: 410, protein: 32, carbs: 46, fat: 10 },
  { id: 2, name: "Grilled Chicken Quinoa Salad", category: "Lunch", calories: 640, protein: 48, carbs: 58, fat: 22 },
  { id: 3, name: "Baked Salmon & Sweet Potato", category: "Dinner", calories: 590, protein: 42, carbs: 48, fat: 24 },
];

const INITIAL_WORKOUTS = [
  { id: 1, name: "Upper Body Strength Circuit", category: "Strength", duration: 40, caloriesBurned: 310 },
  { id: 2, name: "Evening Brisk Walk", category: "Cardio", duration: 25, caloriesBurned: 145 },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [goals, setGoals] = useState(DEFAULT_GOALS);
  const [waterGlasses, setWaterGlasses] = useState(6);
  const [steps, setSteps] = useState(7840);
  const [meals, setMeals] = useState(INITIAL_MEALS);
  const [workouts, setWorkouts] = useState(INITIAL_WORKOUTS);

  const [mealName, setMealName] = useState("");
  const [mealCalories, setMealCalories] = useState("");
  const [mealProtein, setMealProtein] = useState("");

  const [workoutName, setWorkoutName] = useState("");
  const [workoutMinutes, setWorkoutMinutes] = useState("");
  const [workoutBurn, setWorkoutBurn] = useState("");

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.goals) setGoals(parsed.goals);
        if (typeof parsed.waterGlasses === "number") setWaterGlasses(parsed.waterGlasses);
        if (typeof parsed.steps === "number") setSteps(parsed.steps);
        if (Array.isArray(parsed.meals)) setMeals(parsed.meals);
        if (Array.isArray(parsed.workouts)) setWorkouts(parsed.workouts);
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ goals, waterGlasses, steps, meals, workouts })
      );
    } catch (_) {}
  }, [goals, waterGlasses, steps, meals, workouts]);

  const totals = useMemo(() => {
    const caloriesConsumed = meals.reduce((sum, m) => sum + Number(m.calories || 0), 0);
    const totalProtein = meals.reduce((sum, m) => sum + Number(m.protein || 0), 0);
    const activeMinutes = workouts.reduce((sum, w) => sum + Number(w.duration || 0), 0);
    const caloriesBurned = workouts.reduce((sum, w) => sum + Number(w.caloriesBurned || 0), 0);
    return { caloriesConsumed, totalProtein, activeMinutes, caloriesBurned };
  }, [meals, workouts]);

  const handleAddMeal = (e) => {
    e.preventDefault();
    if (!mealName.trim() || !mealCalories) return;
    setMeals((prev) => [
      {
        id: Date.now(),
        name: mealName.trim(),
        category: "Meal",
        calories: Number(mealCalories) || 0,
        protein: Number(mealProtein) || 0,
        carbs: 0,
        fat: 0,
      },
      ...prev,
    ]);
    setMealName("");
    setMealCalories("");
    setMealProtein("");
  };

  const handleAddWorkout = (e) => {
    e.preventDefault();
    if (!workoutName.trim() || !workoutMinutes) return;
    setWorkouts((prev) => [
      {
        id: Date.now(),
        name: workoutName.trim(),
        category: "Fitness",
        duration: Number(workoutMinutes) || 0,
        caloriesBurned: Number(workoutBurn) || 0,
      },
      ...prev,
    ]);
    setWorkoutName("");
    setWorkoutMinutes("");
    setWorkoutBurn("");
  };

  const navItems = [
    ["home", "Home"],
    ["about", "About"],
    ["features", "Features"],
    ["tracker", "Wellness Tracker"],
    ["contact", "Contact"],
  ];

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 960, margin: "0 auto", padding: 16 }}>
      <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, paddingBottom: 14, borderBottom: "1px solid #e2e8f0" }}>
        <div>
          <strong style={{ fontSize: 20, color: "#059669" }}>HealthTrack</strong>
          <div style={{ fontSize: 12, color: "#64748b" }}>CSCI426 Wellness &amp; Fitness System</div>
        </div>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {navItems.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setPage(key)}
              style={{
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid #cbd5e1",
                background: page === key ? "#059669" : "#ffffff",
                color: page === key ? "#ffffff" : "#0f172a",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main style={{ marginTop: 20 }}>
        {page === "home" && (
          <div>
            <h1>Build healthier daily habits with HealthTrack</h1>
            <p>Track meals, workouts, water glasses, and daily steps in one clean workspace.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginTop: 16 }}>
              <div style={{ padding: 14, border: "1px solid #e2e8f0", borderRadius: 12 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Calories Consumed</div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{totals.caloriesConsumed} / {goals.calorieTarget}</div>
              </div>
              <div style={{ padding: 14, border: "1px solid #e2e8f0", borderRadius: 12 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Active Minutes</div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{totals.activeMinutes} / {goals.activeMinutesTarget} min</div>
              </div>
              <div style={{ padding: 14, border: "1px solid #e2e8f0", borderRadius: 12 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Hydration</div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{waterGlasses} / {goals.waterTarget} glasses</div>
              </div>
              <div style={{ padding: 14, border: "1px solid #e2e8f0", borderRadius: 12 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Daily Steps</div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{steps}</div>
              </div>
            </div>
            <button
              onClick={() => setPage("tracker")}
              style={{ marginTop: 18, padding: "10px 16px", borderRadius: 8, border: "none", background: "#059669", color: "#fff", fontWeight: 600 }}
            >
              Open Wellness Tracker
            </button>
          </div>
        )}

        {page === "about" && (
          <div>
            <h2>About HealthTrack</h2>
            <p>
              Built for CSCI426 (Instructor: Fahed Al Shmaysani) by Ali Shaaban (42410030) and Ali Al Hadi Hallal (42410006).
            </p>
            <p>All logs and targets save automatically in your browser using localStorage.</p>
          </div>
        )}

        {page === "features" && (
          <div>
            <h2>Features &amp; Daily Target Settings</h2>
            <p>Adjust your daily calorie target below:</p>
            <label style={{ display: "block", marginTop: 10 }}>
              Daily Calorie Target (kcal):{" "}
              <input
                type="number"
                value={goals.calorieTarget}
                onChange={(e) => setGoals({ ...goals, calorieTarget: Number(e.target.value) || 2000 })}
                style={{ padding: 6, borderRadius: 6, border: "1px solid #cbd5e1" }}
              />
            </label>
          </div>
        )}

        {page === "tracker" && (
          <div>
            <h2>Dynamic Wellness Tracker</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <strong>Water: {waterGlasses} / {goals.waterTarget} glasses</strong>
              <button onClick={() => setWaterGlasses((w) => Math.max(0, w - 1))}>-</button>
              <button onClick={() => setWaterGlasses((w) => w + 1)}>+</button>
            </div>

            <form onSubmit={handleAddMeal} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
              <input placeholder="Meal name" value={mealName} onChange={(e) => setMealName(e.target.value)} required />
              <input type="number" placeholder="Calories" value={mealCalories} onChange={(e) => setMealCalories(e.target.value)} required />
              <input type="number" placeholder="Protein (g)" value={mealProtein} onChange={(e) => setMealProtein(e.target.value)} />
              <button type="submit">Add Meal</button>
            </form>
            <ul>
              {meals.map((m) => (
                <li key={m.id}>
                  {m.name} — {m.calories} kcal ({m.protein}g protein){" "}
                  <button onClick={() => setMeals((prev) => prev.filter((x) => x.id !== m.id))}>Delete</button>
                </li>
              ))}
            </ul>

            <form onSubmit={handleAddWorkout} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18, marginBottom: 12 }}>
              <input placeholder="Workout name" value={workoutName} onChange={(e) => setWorkoutName(e.target.value)} required />
              <input type="number" placeholder="Minutes" value={workoutMinutes} onChange={(e) => setWorkoutMinutes(e.target.value)} required />
              <input type="number" placeholder="Burned kcal" value={workoutBurn} onChange={(e) => setWorkoutBurn(e.target.value)} />
              <button type="submit">Add Workout</button>
            </form>
            <ul>
              {workouts.map((w) => (
                <li key={w.id}>
                  {w.name} — {w.duration} min (-{w.caloriesBurned} kcal){" "}
                  <button onClick={() => setWorkouts((prev) => prev.filter((x) => x.id !== w.id))}>Delete</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {page === "contact" && (
          <div>
            <h2>Contact Us</h2>
            {contactSent && <p style={{ color: "#059669", fontWeight: 600 }}>Message sent! Thank you for reaching out.</p>}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!contactName.trim() || !contactEmail.includes("@")) return;
                setContactSent(true);
                setContactName("");
                setContactEmail("");
                setContactMsg("");
              }}
              style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 420 }}
            >
              <input placeholder="Your Name" value={contactName} onChange={(e) => setContactName(e.target.value)} required />
              <input type="email" placeholder="Your Email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} required />
              <textarea placeholder="Message" rows={3} value={contactMsg} onChange={(e) => setContactMsg(e.target.value)} />
              <button type="submit">Send Message</button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
