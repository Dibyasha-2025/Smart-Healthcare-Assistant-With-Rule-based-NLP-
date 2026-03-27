function DoctorDashboard({ patients }) {

  // 🔢 RISK COUNTS
  const high = patients.filter(p => p.risk === "High").length;
  const moderate = patients.filter(p => p.risk === "Moderate").length;
  const low = patients.filter(p => p.risk === "Low").length;

  // 🏥 FACILITY DATABASE (SIMULATED)
  const FACILITY_DB = {
    High: [
      {
        name: "City Emergency Hospital",
        location: "Sector 5, Main Road",
        phone: "+919000011111",
        distance: "1.0 km"
      },
      {
        name: "Apollo Multi-Specialty Hospital",
        location: "Ring Road, Block A",
        phone: "+919000022222",
        distance: "2.8 km"
      }
    ],
    Moderate: [
      {
        name: "City Care Clinic",
        location: "Sector 10, Main Road",
        phone: "+919876543210",
        distance: "1.2 km"
      },
      {
        name: "Green Life Hospital (OPD)",
        location: "Ring Road, Block B",
        phone: "+919123456789",
        distance: "2.5 km"
      }
    ]
  };

  // 🧠 DOCTOR DECISION LOGIC
  const getDecision = (risk) => {
    if (risk === "High") {
      return {
        advice: "Emergency symptoms detected. Immediate hospital visit required.",
        decision: "Emergency Visit",
        medicine: "Prescribed after examination"
      };
    }

    if (risk === "Moderate") {
      return {
        advice: "Consult doctor within 24–48 hours.",
        decision: "Doctor Consultation",
        medicine: "Basic medication may be sufficient"
      };
    }

    return {
      advice: "Home care and monitoring advised.",
      decision: "No Immediate Visit",
      medicine: "OTC medication if required"
    };
  };

  // 📍 FACILITY RENDERER (FIXED)
  const renderFacilities = (risk) => {
    if (risk === "Low") {
      return <span style={{ color: "green" }}>Not Required</span>;
    }

    return (
      <ul style={{ paddingLeft: "15px" }}>
        {FACILITY_DB[risk].map((f, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <b>{f.name}</b><br />
            📍 {f.location}<br />
            📏 {f.distance}<br />
            📞 {f.phone}<br />

            <a
              href={`tel:${f.phone}`}
              style={{
                display: "inline-block",
                marginTop: "5px",
                padding: "4px 8px",
                background: "#1976d2",
                color: "white",
                borderRadius: "5px",
                textDecoration: "none",
                fontSize: "12px"
              }}
            >
              📲 Call Reception
            </a>
          </li>
        ))}
      </ul>
    );
  };

  // 🚨 PATIENT EMERGENCY CONTACTS (HIGH RISK ONLY)
  const renderEmergencyContacts = (patient) => {
    if (patient.risk !== "High" || !patient.emergencyContacts) return null;

    const { primary, secondary, tertiary } = patient.emergencyContacts;

    return (
      <div
        style={{
          marginTop: "10px",
          background: "#ffecec",
          padding: "8px",
          borderRadius: "6px"
        }}
      >
        <b>🚨 Patient Emergency Contacts</b><br />

        📞 Primary: {primary} <br />
        <a href={`tel:${primary}`} style={{ color: "red" }}>Call</a>

        {secondary && (
          <>
            <br />📞 Secondary: {secondary}<br />
            <a href={`tel:${secondary}`}>Call</a>
          </>
        )}

        {tertiary && (
          <>
            <br />📞 Tertiary: {tertiary}<br />
            <a href={`tel:${tertiary}`}>Call</a>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="card">
      <h2>👨‍⚕️ Doctor Dashboard</h2>
      <p>Risk-based triage and hospital routing system</p>

      {/* 🔥 SUMMARY */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div className="card">🔴 High: {high}</div>
        <div className="card">🟠 Moderate: {moderate}</div>
        <div className="card">🟢 Low: {low}</div>
      </div>

      {/* 📋 TABLE */}
      {patients.length === 0 ? (
        <p>No patients registered.</p>
      ) : (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Symptoms</th>
              <th>Risk</th>
              <th>Doctor Advice</th>
              <th>Visit Decision</th>
              <th>Nearest Facility / Emergency</th>
            </tr>
          </thead>

          <tbody>
            {patients.map(p => {
              const d = getDecision(p.risk);

              return (
                <tr key={p.id}>
                  <td><b>{p.name}</b></td>
                  <td>{new Date(p.id).toLocaleDateString()}</td>
                  <td>{p.symptoms}</td>

                  <td
                    style={{
                      fontWeight: "bold",
                      color:
                        p.risk === "High" ? "red" :
                        p.risk === "Moderate" ? "orange" : "green"
                    }}
                  >
                    {p.risk}
                  </td>

                  <td>
                    <b>{d.advice}</b><br />
                    <small>💊 {d.medicine}</small>
                  </td>

                  <td><b>{d.decision}</b></td>

                  <td>
                    {renderFacilities(p.risk)}
                    {renderEmergencyContacts(p)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DoctorDashboard;
