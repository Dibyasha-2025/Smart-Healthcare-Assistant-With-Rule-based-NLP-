import { useState, useMemo } from "react";

/* ================= 🧠 MEDICAL KNOWLEDGE BASE ================= */

// Critical diseases (always HIGH)
const CRITICAL_DISEASES = [
  "heart attack",
  "stroke",
  "appendicitis",
  "asthma attack"
];

// Emergency symptoms (strict)
const EMERGENCY_KEYWORDS = [
  "chest pain",
  "loss of consciousness",
  "face drooping",
  "slurred speech",
  "severe bleeding"
];

// Disease database
const DISEASE_DB = [
  { name: "Heart Attack", keywords: ["chest pain", "jaw pain", "left arm pain", "sweating"], risk: "High" },
  { name: "Stroke", keywords: ["face drooping", "slurred speech", "one side weakness"], risk: "High" },
  { name: "Dengue", keywords: ["high fever", "joint pain"], risk: "High" },
  { name: "Pneumonia", keywords: ["productive cough", "high fever"], risk: "High" },

  { name: "COVID-19", keywords: ["fever", "dry cough", "loss of smell"], risk: "Moderate" },
  { name: "Hypertension", keywords: ["high bp", "pressure", "headache"], risk: "Moderate" },
  { name: "Diabetes", keywords: ["frequent urination", "excessive thirst", "fatigue"], risk: "Moderate" },
  { name: "Food Poisoning", keywords: ["vomiting", "diarrhea"], risk: "Moderate" },

  { name: "Migraine", keywords: ["headache", "nausea"], risk: "Low" },
  { name: "Anemia", keywords: ["fatigue", "weakness"], risk: "Low" },
  { name: "Allergy", keywords: ["sneezing", "itching"], risk: "Low" }
];

function PatientDashboard({ patients, setPatients }) {

  /* BASIC INFO */
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [symptoms, setSymptoms] = useState("");

  /* VITALS */
  const [temperature, setTemperature] = useState("");
  const [bp, setBp] = useState("");
  const [spo2, setSpo2] = useState("");

  /* EMERGENCY CONTACTS */
  const [emergency1, setEmergency1] = useState("");
  const [emergency2, setEmergency2] = useState("");
  const [emergency3, setEmergency3] = useState("");

  const text = symptoms.toLowerCase();

  /* ================= BMI INDEX + REVIEW ================= */
  const bmiData = useMemo(() => {
    if (!height || !weight || height < 100 || weight < 20) return null;

    const h = height / 100;
    const bmi = (weight / (h * h)).toFixed(1);

    let category = "Normal";
    let color = "green";
    let review = "Healthy weight. Maintain balanced diet and regular exercise.";

    if (bmi < 18.5) {
      category = "Underweight";
      color = "orange";
      review = "Low body weight. Nutritional improvement recommended.";
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight";
      color = "orange";
      review = "Increased health risk. Lifestyle modification advised.";
    } else if (bmi >= 30) {
      category = "Obese";
      color = "red";
      review = "High health risk. Medical supervision and weight management required.";
    }

    return { bmi, category, color, review };
  }, [height, weight]);

  /* ================= 🧠 RISK ENGINE ================= */
  const calculateRisk = () => {

    for (let d of CRITICAL_DISEASES) {
      if (text.includes(d)) {
        return { risk: "High", conditions: [d.toUpperCase()] };
      }
    }

    for (let e of EMERGENCY_KEYWORDS) {
      if (text.includes(e)) {
        return { risk: "High", conditions: ["Medical Emergency"] };
      }
    }

    let detected = [];
    let risk = "Low";

    DISEASE_DB.forEach(d => {
      d.keywords.forEach(k => {
        if (text.includes(k)) {
          detected.push(d.name);
          if (d.risk === "High") risk = "High";
          else if (d.risk === "Moderate" && risk !== "High") risk = "Moderate";
        }
      });
    });

    if (spo2 && Number(spo2) < 92) risk = "High";
    if (temperature && Number(temperature) >= 40) risk = "High";

    if (bp) {
      const [s, d] = bp.split("/").map(Number);
      if ((s >= 140 || d >= 90) && risk === "Low") risk = "Moderate";
    }

    if (age >= 60 && risk === "Low") risk = "Moderate";

    if (bmiData?.category === "Obese" && risk === "Low") risk = "Moderate";

    return {
      risk,
      conditions: detected.length ? detected : ["General Symptoms"]
    };
  };

  /* ================= REGISTER ================= */
  const registerPatient = () => {
    if (!name || !age || !gender || !symptoms || !emergency1) {
      alert("Please fill all required fields including Emergency Contact 1");
      return;
    }

    const { risk, conditions } = calculateRisk();

    setPatients([
      ...patients,
      {
        id: Date.now(),
        name,
        age,
        gender,
        symptoms,
        bmi: bmiData,
        vitals: { temperature, bp, spo2 },
        emergencyContacts: {
          primary: emergency1,
          secondary: emergency2 || null,
          tertiary: emergency3 || null
        },
        detectedConditions: conditions,
        risk
      }
    ]);

    // Reset
    setName(""); setAge(""); setGender("");
    setHeight(""); setWeight(""); setSymptoms("");
    setTemperature(""); setBp(""); setSpo2("");
    setEmergency1(""); setEmergency2(""); setEmergency3("");
  };

  /* ================= UI ================= */
  return (
    <div className="card">
      <h2>🧍 Smart Patient Registration</h2>
      <p>Clinically realistic rule-based triage system</p>

      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input type="number" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} />

      <select value={gender} onChange={e => setGender(e.target.value)}>
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      <input type="number" placeholder="Height (cm)" value={height} onChange={e => setHeight(e.target.value)} />
      <input type="number" placeholder="Weight (kg)" value={weight} onChange={e => setWeight(e.target.value)} />

      {/* 🔥 BMI DISPLAY */}
      {bmiData && (
        <div style={{ color: bmiData.color }}>
          <b>BMI Index:</b> {bmiData.bmi} <br />
          <b>Category:</b> {bmiData.category} <br />
          <small>{bmiData.review}</small>
        </div>
      )}

      <textarea
        rows="3"
        placeholder="Describe symptoms"
        value={symptoms}
        onChange={e => setSymptoms(e.target.value)}
      />

      {text.includes("fever") && (
        <input type="number" placeholder="Temperature (°C)" value={temperature} onChange={e => setTemperature(e.target.value)} />
      )}

      {(text.includes("bp") || text.includes("pressure")) && (
        <input placeholder="Blood Pressure (120/80)" value={bp} onChange={e => setBp(e.target.value)} />
      )}

      {(text.includes("breathing") || text.includes("shortness")) && (
        <input type="number" placeholder="SpO₂ (%)" value={spo2} onChange={e => setSpo2(e.target.value)} />
      )}

      {/* 🚨 Emergency Contacts */}
      <h3>🚨 Emergency Contacts</h3>
      <input placeholder="Emergency Contact 1 (Required)" value={emergency1} onChange={e => setEmergency1(e.target.value)} />
      <input placeholder="Emergency Contact 2 (Optional)" value={emergency2} onChange={e => setEmergency2(e.target.value)} />
      <input placeholder="Emergency Contact 3 (Optional)" value={emergency3} onChange={e => setEmergency3(e.target.value)} />

      <button onClick={registerPatient}>Register Patient</button>
    </div>
  );
}

export default PatientDashboard;
