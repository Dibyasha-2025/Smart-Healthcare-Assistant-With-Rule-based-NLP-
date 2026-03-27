import { useState } from "react";
import Home from "./pages/Home";
import SymptomChecker from "./components/SymptomChecker";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./components/DoctorDashboard";
import Sustainability from "./components/Sustainability";
import Navbar from "./components/Navbar";

const Section = ({ id, children }) => (
  <section id={id} className="app-section">
    {children}
  </section>
);

function App() {
  // 🔑 CENTRAL SOURCE OF TRUTH
  const [patients, setPatients] = useState([]);

  return (
    <div>
      <Navbar />

      <Section id="home">
        <Home />
      </Section>

      <Section id="symptoms">
        <SymptomChecker />
      </Section>

      <Section id="patient">
        <PatientDashboard
          patients={patients}
          setPatients={setPatients}
        />
      </Section>

      <Section id="doctor">
        <DoctorDashboard
          patients={patients}
          setPatients={setPatients}
        />
      </Section>

      <Section id="sustainability">
        <Sustainability />
      </Section>
    </div>
  );
}

export default App;
