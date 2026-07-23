import { NAV_LINKS } from "../data/data";
import { GOLD, NAVY } from "../constants";
import logoImg from "../assets/logo.jpg";

export default function Footer({
  scrollTo,
}) {
  return (
    <footer
      style={{
        background: "#f9f6f0",
        padding: "48px 5% 32px",
        textAlign: "center",
        borderTop: "1px solid #eee8db",
      }}
    >
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "center" }}>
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

      <h3
        style={{
          color: NAVY,
          marginBottom: 6,
          fontSize: 22,
          fontFamily: "Playfair Display, Georgia, serif",
        }}
      >
        Swati Kumari
      </h3>

      <p
        style={{
          color: GOLD,
          fontSize: 12,
          letterSpacing: 2,
          fontWeight: 600,
          marginBottom: 24,
        }}
      >
        SPEAKER · TRAINER · COUNSELLOR
      </p>

      <div
        style={{
          display: "flex",
          justifyContent:
            "center",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            onClick={() =>
              scrollTo(link)
            }
            style={{
              background: "none",
              border: "none",
              color: "#55524d",
              fontSize: 14,
              fontFamily: "Poppins, sans-serif",
              cursor: "pointer",
              transition: "color 0.2s ease",
            }}
            onMouseOver={(e) => (e.target.style.color = GOLD)}
            onMouseOut={(e) => (e.target.style.color = "#55524d")}
          >
            {link}
          </button>
        ))}
      </div>

      <p
        style={{
          marginTop: 32,
          color: "#88837a",
          fontSize: 13,
        }}
      >
        © 2026 Swati Kumari. All rights reserved.
      </p>
    </footer>
  );
}