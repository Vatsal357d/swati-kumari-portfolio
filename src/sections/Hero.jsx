import { GOLD, NAVY } from "../constants";

export default function Hero({
  scrollTo,
}) {
  return (
    <section
      id="Home"
      style={{
        minHeight: "100vh",
        padding: "140px 5% 90px",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: `linear-gradient(
          135deg,
          #fdfbf7 0%,
          #f9f5ec 50%,
          #f4eee0 100%
        )`,
        borderBottom: "1px solid #eee8db",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
        }}
      >
        <div
          style={{
            maxWidth: 760,
          }}
        >
          <p
            style={{
              color: GOLD,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 4,
              marginBottom: 20,
              textTransform: "uppercase",
            }}
          >
            ✦ Public Speaker · POSH Trainer · Career Counsellor
          </p>

          <h1
            style={{
              color: NAVY,
              fontSize:
                "clamp(36px,5.5vw,64px)",
              lineHeight: 1.15,
              marginBottom: 24,
              fontWeight: 800,
            }}
          >
            Empowering Voices.
            <br />
            <span
              style={{
                color: GOLD,
              }}
            >
              Transforming Mindsets.
            </span>
            <br />
            Building Confident Leaders.
          </h1>

          <div
            style={{
              width: 80,
              height: 3,
              background: `linear-gradient(
                90deg,
                ${GOLD},
                transparent
              )`,
              marginBottom: 28,
            }}
          />

          <p
            style={{
              color: "#55524d",
              lineHeight: 1.85,
              marginBottom: 40,
              maxWidth: 640,
              fontSize: 17,
            }}
          >
            Swati Kumari is a Public Speaker, POSH Trainer, Career Counsellor,
            and Educator dedicated to confidence-building, effective communication,
            and executive leadership development.
          </p>

          <div
            className="hero-btns"
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <button
              className="btn-gold"
              onClick={() =>
                scrollTo("Contact")
              }
            >
              Book a Session
            </button>

            <button
              className="btn-outline"
              onClick={() =>
                scrollTo("About")
              }
            >
              View Profile
            </button>
          </div>

          <div
            style={{
              marginTop: 56,
              display: "flex",
              gap: 48,
              flexWrap: "wrap",
              paddingTop: 32,
              borderTop: "1px solid #e8e2d5",
            }}
          >
            {[
              [
                "500+",
                "Sessions Conducted",
              ],
              [
                "6+",
                "Awards & Honours",
              ],
              [
                "10+",
                "Years of Excellence",
              ],
            ].map(([num, label]) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: GOLD,
                    fontFamily: "Playfair Display, Georgia, serif",
                  }}
                >
                  {num}
                </div>

                <div
                  style={{
                    color: "#77726b",
                    fontSize: 13,
                    marginTop: 4,
                    fontWeight: 500,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}