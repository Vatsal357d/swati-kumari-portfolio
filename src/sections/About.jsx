import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import {
  GOLD,
  NAVY,
  LIGHT_GOLD,
} from "../constants";

export default function About() {
  return (
    <section
      id="About"
      style={{
        padding: "96px 5%",
        background: "#ffffff",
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
            label="Who I Am"
            title="Meet Swati Kumari"
          />
        </FadeIn>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: 64,
            alignItems: "center",
          }}
        >
          <FadeIn delay={0.1}>
            <div
              style={{
                position: "relative",
              }}
            >
              <div
                style={{
                  background: `linear-gradient(
                    135deg,
                    #fdfbf7,
                    #f4eee0
                  )`,
                  border: `2px solid ${GOLD}`,
                  borderRadius: 16,
                  aspectRatio: "3/4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    "center",
                  overflow: "hidden",
                  maxHeight: 480,
                  boxShadow: "0 15px 35px rgba(212, 175, 55, 0.12)",
                }}
              >
                <div
                  style={{
                    textAlign: "center",
                    padding: 40,
                  }}
                >
                  <div
                    style={{
                      fontSize: 96,
                      marginBottom: 16,
                    }}
                  >
                    👩‍💼
                  </div>

                  <p
                    style={{
                      color: NAVY,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: 2,
                      fontFamily: "Playfair Display, Georgia, serif",
                    }}
                  >
                    SWATI KUMARI
                  </p>

                  <p
                    style={{
                      color: GOLD,
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: 3,
                      textTransform:
                        "uppercase",
                      marginTop: 8,
                    }}
                  >
                    Professional Headshot
                  </p>
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: -20,
                  right: -20,
                  background: GOLD,
                  borderRadius: 12,
                  padding:
                    "20px 28px",
                  boxShadow: "0 8px 20px rgba(212, 175, 55, 0.3)",
                }}
              >
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 800,
                    color: "#ffffff",
                    fontFamily: "Playfair Display, Georgia, serif",
                  }}
                >
                  10+
                </div>

                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "rgba(255, 255, 255, 0.95)",
                  }}
                >
                  Years Experience
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div>
              <h3
                style={{
                  fontSize: 32,
                  color: NAVY,
                  marginBottom: 16,
                  lineHeight: 1.25,
                }}
              >
                Trainer. Speaker.
                <br />
                Educator. Changemaker.
              </h3>

              <div
                style={{
                  width: 56,
                  height: 3,
                  background: GOLD,
                  marginBottom: 24,
                }}
              />

              <p
                style={{
                  color: "#55524d",
                  lineHeight: 1.9,
                  marginBottom: 20,
                  fontSize: 15,
                }}
              >
                Swati Kumari is a distinguished Public Speaker, POSH Facilitator,
                Career Counsellor, and Senior Secondary Educator.
              </p>

              <p
                style={{
                  color: "#55524d",
                  lineHeight: 1.9,
                  marginBottom: 32,
                  fontSize: 15,
                }}
              >
                Her work spans students, professionals, parents, and institutions —
                helping people build confidence, communicate with impact, and lead with purpose.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "1fr 1fr",
                  gap: 16,
                }}
              >
                {[
                  "Public Speaking Expert",
                  "Certified POSH Trainer",
                  "Career Counsellor",
                  "School Educator",
                  "Motivational Speaker",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems:
                        "center",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius:
                          "50%",
                        background:
                          LIGHT_GOLD,
                        border: `1px solid ${GOLD}`,
                        color: GOLD,
                        fontSize: 12,
                        fontWeight: 700,
                        display: "flex",
                        justifyContent:
                          "center",
                        alignItems:
                          "center",
                      }}
                    >
                      ✓
                    </div>

                    <span style={{ fontSize: 14, color: "#333", fontWeight: 500 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}