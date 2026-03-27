function Sustainability() {
  const beforeAQI = 160;
  const afterAQI = 130;

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return "green";
    if (aqi <= 100) return "goldenrod";
    if (aqi <= 200) return "orange";
    if (aqi <= 300) return "red";
    return "darkred";
  };

  return (
    <div style={{ padding: "40px" }}>
      <div className="card">
        <h2>🌱 Sustainability & AQI Impact Analysis</h2>

        <p>
          This prototype demonstrates how digital healthcare registration
          reduces unnecessary hospital visits, leading to ecological and
          societal sustainability.
        </p>

        <hr />

        {/* Ecological Sustainability */}
        <h3>🌍 Ecological Sustainability</h3>
        <ul>
          <li>Reduced patient travel and vehicle emissions</li>
          <li>Lower fuel consumption</li>
          <li>Reduced pollution-related diseases</li>
          <li>Improved local air quality</li>
        </ul>

        <hr />

        {/* Societal Sustainability */}
        <h3>🤝 Societal Sustainability</h3>
        <ul>
          <li>No hospital visiting charges</li>
          <li>No preliminary doctor consultation charges</li>
          <li>Reduced medicine misuse</li>
          <li>Accessible healthcare for all</li>
        </ul>

        <hr />

        {/* AQI Section */}
        <h3>📊 Air Quality Index (AQI) Impact</h3>

        <p>
          Reduced hospital visits directly reduce short-distance vehicle travel,
          contributing to improved local AQI levels.
        </p>

        <div style={{ marginTop: "20px" }}>
          <p>
            <b>Before Digital Registration:</b>{" "}
            <span style={{ color: getAQIColor(beforeAQI) }}>
              AQI {beforeAQI} (Moderate–Poor)
            </span>
          </p>

          <div
            style={{
              height: "20px",
              width: "100%",
              backgroundColor: "#eee",
              borderRadius: "10px",
              marginBottom: "15px",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${beforeAQI / 3}%`,
                backgroundColor: getAQIColor(beforeAQI),
                borderRadius: "10px",
              }}
            />
          </div>

          <p>
            <b>After Using Smart Healthcare App:</b>{" "}
            <span style={{ color: getAQIColor(afterAQI) }}>
              AQI {afterAQI} (Moderate)
            </span>
          </p>

          <div
            style={{
              height: "20px",
              width: "100%",
              backgroundColor: "#eee",
              borderRadius: "10px",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${afterAQI / 3}%`,
                backgroundColor: getAQIColor(afterAQI),
                borderRadius: "10px",
              }}
            />
          </div>
        </div>

        <p
          style={{
            marginTop: "25px",
            fontWeight: "bold",
            color: "#2e7d32",
          }}
        >
          Digital healthcare adoption contributes to cleaner air, reduced carbon
          footprint, and healthier communities.
        </p>
      </div>
    </div>
  );
}

export default Sustainability;
