import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import { GOLD, NAVY } from "../constants";

export default function Experience() {
  return (
    <section
      id="Experience"
      style={{
        padding: "96px 5%",
        background: "#ffffff",
        borderBottom: "1px solid #eee8db",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <FadeIn>
          <SectionHeader
            label="My Journey"
            title="Professional Experience"
          />
        </FadeIn>

        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
          }}
        >
          <FadeIn delay={0.1}>
            <div
              style={{
                background: "#fdfbf7",
                borderRadius: 14,
                padding: 44,
                border: "1px solid #eee8db",
                borderLeft: `6px solid ${GOLD}`,
                boxShadow: "0 10px 30px rgba(212, 175, 55, 0.08)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 12,
                  marginBottom: 24,
                }}
              >
                <div>
                  <h3
                    style={{
                      color: NAVY,
                      fontSize: 24,
                    }}
                  >
                    PGT History
                  </h3>

                  <p
                    style={{
                      color: GOLD,
                      fontWeight: 600,
                      fontSize: 16,
                      marginTop: 4,
                    }}
                  >
                    Modern Delhi International School, Faridabad
                  </p>
                </div>

                <div
                  style={{
                    background: NAVY,
                    color: "#ffffff",
                    padding:
                      "6px 16px",
                    borderRadius: 20,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 1.5,
                  }}
                >
                  CURRENT ROLE
                </div>
              </div>

              {[
                "🎓 Senior Secondary teaching with academic excellence",
                "🗣️ Mentoring students in communication & confidence",
                "🏆 Heading the Debating Club & Oratory Programs",
                "👑 Leadership development & student empowerment",
              ].map((item) => (
                <p
                  key={item}
                  style={{
                    marginBottom: 14,
                    color: "#44413c",
                    fontSize: 15,
                    lineHeight: 1.7,
                  }}
                >
                  {item}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}