import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import { CERTS } from "../data/data";
import { GOLD, NAVY, LIGHT_GOLD } from "../constants";

export default function Certifications() {
  return (
    <section
      id="Certifications"
      style={{
        padding: "96px 5%",
        background: `linear-gradient(135deg, #fdfbf7 0%, #f7f2e7 100%)`,
        borderBottom: "1px solid #eee8db",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <SectionHeader
            label="Credentials"
            title="Certifications"
            light={false}
          />
        </FadeIn>

        <div
          className="certs-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 24,
          }}
        >
          {CERTS.map((cert, index) => (
            <FadeIn
              key={cert.title}
              delay={index * 0.08}
            >
              <div className="cert-card dark" style={{ textAlign: "center" }}>
                <div style={{
                  fontSize: 36,
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: LIGHT_GOLD,
                  border: `1px solid ${GOLD}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}>
                  {cert.icon}
                </div>

                <div
                  style={{
                    width: 40,
                    height: 2,
                    background: GOLD,
                    margin: "12px auto 16px",
                  }}
                />

                <h4
                  style={{
                    color: NAVY,
                    fontSize: 18,
                    marginBottom: 8,
                  }}
                >
                  {cert.title}
                </h4>

                <p
                  style={{
                    color: "#66625c",
                    fontSize: 14,
                  }}
                >
                  {cert.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}