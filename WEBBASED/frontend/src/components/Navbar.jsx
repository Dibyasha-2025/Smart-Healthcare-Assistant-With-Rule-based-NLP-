import { useState, useEffect } from "react";

function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Symptom Checker", id: "symptoms" },
    { label: "Patient Dashboard", id: "patient" },
    { label: "Doctor Dashboard", id: "doctor" },
    { label: "Sustainability", id: "sustainability" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  // Detect active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      navItems.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActive(item.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#1976d2",
        color: "white",
        padding: "15px 25px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0 }}>🩺 Smart Healthcare</h2>

        {/* Hamburger (Mobile) */}
        <span
          style={{
            display: "none",
            fontSize: "26px",
            cursor: "pointer",
          }}
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </span>

        {/* Desktop Menu */}
        <div className="nav-links">
          {navItems.map((item) => (
            <span
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                marginLeft: "20px",
                cursor: "pointer",
                fontWeight: "600",
                color: active === item.id ? "#ffeb3b" : "white",
                borderBottom:
                  active === item.id ? "2px solid #ffeb3b" : "none",
              }}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ marginTop: "15px" }}>
          {navItems.map((item) => (
            <div
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                padding: "10px 0",
                cursor: "pointer",
                color: active === item.id ? "#ffeb3b" : "white",
                fontWeight: "600",
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Navbar;
