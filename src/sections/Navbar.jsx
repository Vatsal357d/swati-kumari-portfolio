import { NAV_LINKS } from "../data/data";
import { GOLD, NAVY } from "../constants";
import logoImg from "../assets/logo.jpg";

export default function Navbar({
  active,
  menuOpen,
  setMenuOpen,
  scrollTo,
  scrolled,
}) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 4%",
        background: scrolled
          ? "rgba(253, 251, 247, 0.97)"
          : "rgba(253, 251, 247, 0.88)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid #eee8db" : "1px solid rgba(238, 232, 219, 0.5)",
        boxShadow: scrolled ? "0 4px 20px rgba(0, 0, 0, 0.04)" : "none",
        transition: "all 0.4s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1340,
          margin: "0 auto",
          height: 84,
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* 1. Top-Left Logo */}
        <div
          style={{ cursor: "pointer", display: "flex", alignItems: "center", flexShrink: 0, marginRight: 36 }}
          onClick={() => scrollTo("Home")}
        >
          <img
            src={logoImg}
            alt="Mercurio Academy Logo"
            style={{
              height: 64,
              width: "auto",
              objectFit: "contain",
              mixBlendMode: "multiply",
            }}
          />
        </div>

        {/* 2. Desktop Navigation Links (positioned right next to the logo) */}
        <div
          className="desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            flex: 1,
          }}
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item}
              className="nav-link"
              style={{
                color:
                  active === item
                    ? GOLD
                    : "#2c2a27",
                fontWeight: active === item ? 700 : 500,
                fontSize: 13.5,
                padding: "8px 12px",
                letterSpacing: "0.2px",
                whiteSpace: "nowrap",
              }}
              onClick={() => scrollTo(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* 3. Book Now CTA (pushed to far right) */}
        <button
          className="btn-gold desktop-cta"
          style={{
            marginLeft: "auto",
            padding: "10px 24px",
            fontSize: 13,
            fontWeight: 600,
            flexShrink: 0,
          }}
          onClick={() =>
            scrollTo("Contact")
          }
        >
          Book Now
        </button>

        {/* 4. Mobile Menu Button */}
        <button
          className="mobile-menu"
          style={{
            display: "none",
            border: "none",
            background: "none",
            color: NAVY,
            fontSize: 28,
            cursor: "pointer",
            marginLeft: "auto",
          }}
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          style={{
            background: "#fdfbf7",
            padding: "16px 5%",
            borderBottom: "1px solid #eee8db",
          }}
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item}
              className="nav-link"
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "10px 0",
                fontSize: 15,
                color:
                  active === item
                    ? GOLD
                    : NAVY,
              }}
              onClick={() =>
                scrollTo(item)
              }
            >
              {item}
            </button>
          ))}
          
          <div
            style={{
              marginTop: 16,
              paddingTop: 16,
              borderTop: "1px solid #eee8db",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={logoImg}
              alt="Mercurio Academy Logo"
              style={{
                height: 52,
                width: "auto",
                mixBlendMode: "multiply",
              }}
            />
          </div>
        </div>
      )}
    </nav>
  );
}