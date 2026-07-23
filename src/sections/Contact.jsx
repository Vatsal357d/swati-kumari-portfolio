import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import ContactForm from "../components/ContactForm";
import {
  GOLD,
  NAVY,
  LIGHT_GOLD,
} from "../constants";

export default function Contact() {
  return (
    <section
      id="Contact"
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
            label="Get In Touch"
            title="Book a Session"
            light={false}
          />
        </FadeIn>

        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: 64,
          }}
        >
          <FadeIn delay={0.1}>
            <div>
              <h3
                style={{
                  color: NAVY,
                  marginBottom: 16,
                  fontSize: 28,
                }}
              >
                Let's Work Together
              </h3>

              <p
                style={{
                  color: "#55524d",
                  lineHeight: 1.8,
                  fontSize: 15,
                }}
              >
                Ready to transform your communication, leadership presence, or team culture? Reach out today to schedule a consultation or workshop.
              </p>

              <div
                style={{
                  marginTop: 36,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: LIGHT_GOLD,
                    border: `1px solid ${GOLD}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                  }}>
                    📧
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "#88837a", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600 }}>Email</div>
                    <div style={{ color: NAVY, fontWeight: 600, fontSize: 15 }}>kumari.swati313@gmail.com</div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: LIGHT_GOLD,
                    border: `1px solid ${GOLD}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                  }}>
                    📍
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "#88837a", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600 }}>Location</div>
                    <div style={{ color: NAVY, fontWeight: 600, fontSize: 15 }}>Faridabad, Delhi NCR</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}