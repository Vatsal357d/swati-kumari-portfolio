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
        background: scrolled
          ? "rgba(253,251,247,0.97)"
          : "rgba(253,251,247,0.90)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(238,232,219,0.7)",
        boxShadow: scrolled
          ? "0 6px 20px rgba(0,0,0,0.05)"
          : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          height: "84px",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => scrollTo("Home")}
          style={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            flexShrink: 0,
          }}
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

        {/* Navigation */}
        <div
          className="desktop-nav"
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "28px",
          }}
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="nav-link"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: active === item ? GOLD : "#2b2b2b",
                fontWeight: active === item ? 700 : 500,
                fontSize: "15px",
                letterSpacing: "0.2px",
                padding: "8px 0",
                transition: "0.3s",
                whiteSpace: "nowrap",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Book Now Button */}
        <button
          className="btn-gold desktop-cta"
          onClick={() => scrollTo("Contact")}
          style={{
            padding: "12px 28px",
            fontSize: "15px",
            fontWeight: 600,
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          Book Now
        </button>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            marginLeft: "auto",
            border: "none",
            background: "transparent",
            fontSize: "30px",
            cursor: "pointer",
            color: NAVY,
          }}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "#fdfbf7",
            padding: "20px 5%",
            borderTop: "1px solid #eee8db",
            borderBottom: "1px solid #eee8db",
          }}
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item}
              onClick={() => {
                scrollTo(item);
                setMenuOpen(false);
              }}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                border: "none",
                background: "transparent",
                padding: "14px 0",
                fontSize: "16px",
                color: active === item ? GOLD : NAVY,
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}

          <button
            className="btn-gold"
            onClick={() => {
              scrollTo("Contact");
              setMenuOpen(false);
            }}
            style={{
              width: "100%",
              marginTop: "18px",
              padding: "12px",
              fontSize: "15px",
              fontWeight: 600,
            }}
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}