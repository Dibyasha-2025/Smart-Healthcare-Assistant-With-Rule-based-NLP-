import { useState } from "react";

function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState("");
  const [risk, setRisk] = useState("");
  const [confidenceResults, setConfidenceResults] = useState([]);

  // 🩺 Extended Disease Knowledge Base (UNCHANGED)
  const diseaseDB = [
    {
      name: "Fever",
      keywords: ["high temperature", "headache", "body pain"],
      risk: "low",
      advice: "Rest, stay hydrated, monitor symptoms, and take medicine"
    },
    {
      name: "normal Stomach pain",
      keywords: ["stomach pain", "no appetite"],
      risk: "low",
      advice: "Rest, stay hydrated, monitor symptoms, and take medicine"
    },
    {
      name: "Cough",
      keywords: ["cold", "coughing", "coughing up phlegm", "sore throat"],
      risk: "low",
      advice: "Rest, stay hydrated, and monitor symptoms."
    },
    {
      name: "Common Cold",
      keywords: ["cold", "sneezing", "runny nose"],
      risk: "low",
      advice: "Rest, stay hydrated, and monitor symptoms."
    },
    {
      name: "Migraine",
      keywords: ["headache", "nausea", "light sensitivity"],
      risk: "low",
      advice: "Rest in a quiet place and avoid bright light."
    },
    {
      name: "Food Poisoning",
      keywords: ["vomiting", "diarrhea", "stomach pain"],
      risk: "moderate",
      advice: "Drink fluids and consult a doctor if severe."
    },
    {
      name: "Viral Fever",
      keywords: ["fever", "body pain", "fatigue", "chills", "sweating", "loss of appetite", "headache"],
      risk: "moderate",
      advice: "Take rest, fluids, and consult a doctor if fever persists."
    },
    {
      name: "COVID-like Infection",
      keywords: ["fever", "cough", "loss of taste", "loss of smell"],
      risk: "moderate",
      advice: "Isolate and consult a healthcare professional."
    },
    {
      name: "Fatigue",
      keywords: ["fatigue", "tiredness", "low energy", "weakness", "sleepy", "exhausted", "lethargy"],
      risk: "low",
      advice: "Adequate rest, hydration, and proper sleep recommended."
    },
    {
      name: "Diabetes (High Sugar)",
      keywords: ["frequent urination", "increased thirst", "blurred vision", "fatigue"],
      risk: "moderate",
      advice: "Blood sugar testing is recommended. Consult a doctor."
    },
    {
      name: "Heart Problem",
      keywords: ["chest pain", "left arm pain", "sweating"],
      risk: "high",
      advice: "Emergency! Seek immediate medical assistance."
    },
    {
      name: "Dengue",
      keywords: ["high fever", "joint pain", "rash"],
      risk: "high",
      advice: "Immediate medical consultation required."
    }
  ];

  const analyzeSymptoms = () => {
    const input = symptoms.toLowerCase();
    let maxMatches = 0;
    let matchedDisease = null;

    let confidenceList = [];

    diseaseDB.forEach((disease) => {
      let matchCount = 0;

      disease.keywords.forEach((keyword) => {
        if (input.includes(keyword.toLowerCase())) {
          matchCount++;
        }
      });

      if (matchCount > 0) {
        const confidence = Math.round(
          (matchCount / disease.keywords.length) * 100
        );

        confidenceList.push({
          name: disease.name,
          risk: disease.risk,
          advice: disease.advice,
          confidence
        });
      }

      if (matchCount > maxMatches) {
        maxMatches = matchCount;
        matchedDisease = disease;
      }
    });

    // Sort confidence (highest first)
    confidenceList.sort((a, b) => b.confidence - a.confidence);
    setConfidenceResults(confidenceList);

    if (matchedDisease) {
      setRisk(matchedDisease.risk);
      setResult(
        `Primary Possible Condition: ${matchedDisease.name}. ${matchedDisease.advice}`
      );
    } else {
      setRisk("unknown");
      setResult(
        "Symptoms do not match common conditions. Please consult a healthcare professional."
      );
    }
  };

  return (
    <div style={{ padding: "40px", background: "#f7f9fc" }}>
      <div
        className="card"
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)"
        }}
      >
        <h2 style={{ color: "#0d47a1", marginBottom: "10px" }}>
          🩺 Smart Symptom Checker
        </h2>

        <textarea
          rows="4"
          placeholder="Enter symptoms (e.g., fatigue, frequent urination, chest pain)"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "14px"
          }}
          onChange={(e) => setSymptoms(e.target.value)}
        />

        <br /><br />

        <button
          onClick={analyzeSymptoms}
          disabled={!symptoms.trim()}
          style={{
            padding: "10px 20px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Analyze Symptoms
        </button>

        {/* PRIMARY RESULT */}
        <p
          style={{
            marginTop: "20px",
            fontWeight: "bold",
            color:
              risk === "high"
                ? "#d32f2f"
                : risk === "moderate"
                ? "#ed6c02"
                : risk === "low"
                ? "#2e7d32"
                : "#333"
          }}
        >
          {result}
        </p>

        {/* CONFIDENCE RESULTS */}
        {confidenceResults.length > 0 && (
          <>
            <h3 style={{ marginTop: "30px", color: "#333" }}>
              🔍 Possible Conditions & Confidence
            </h3>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "10px"
              }}
            >
              <thead>
                <tr style={{ background: "#f1f3f6" }}>
                  <th style={thStyle}>Condition</th>
                  <th style={thStyle}>Risk</th>
                  <th style={thStyle}>Confidence</th>
                  <th style={thStyle}>Advice</th>
                </tr>
              </thead>
              <tbody>
                {confidenceResults.map((d, i) => (
                  <tr key={i}>
                    <td style={tdStyle}>{d.name}</td>
                    <td style={tdStyle}>{d.risk}</td>
                    <td style={tdStyle}>{d.confidence}%</td>
                    <td style={tdStyle}>{d.advice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

const thStyle = {
  padding: "10px",
  textAlign: "left",
  fontSize: "14px",
  borderBottom: "1px solid #ddd"
};

const tdStyle = {
  padding: "10px",
  fontSize: "13px",
  borderBottom: "1px solid #eee"
};

export default SymptomChecker;
