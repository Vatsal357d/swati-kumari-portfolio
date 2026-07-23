import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import { TESTIMONIALS } from "../data/data";
import { NAVY, GOLD, LIGHT_GOLD } from "../constants";

export default function Testimonials() {
  return (
    <section
      id="Testimonials"
      style={{
        padding: "96px 5%",
        background: "#f9f6f0",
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
            label="What People Say"
            title="Testimonials"
          />
        </FadeIn>

        <div
          className="testi-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3,1fr)",
            gap: 28,
          }}
        >
          {TESTIMONIALS.map(
            (testimonial, index) => (
              <FadeIn
                key={testimonial.name}
                delay={index * 0.1}
              >
                <div className="testi-card" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div
                      style={{
                        color: GOLD,
                        fontSize: 44,
                        lineHeight: 1,
                        fontFamily: "Playfair Display, Georgia, serif",
                      }}
                    >
                      “
                    </div>

                    <p
                      style={{
                        lineHeight: 1.8,
                        margin:
                          "16px 0 28px",
                        color: "#44413c",
                        fontSize: 14,
                        fontStyle: "italic",
                      }}
                    >
                      {testimonial.text}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: 14,
                      alignItems:
                        "center",
                      borderTop: "1px solid #eee8db",
                      paddingTop: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius:
                          "50%",
                        background: LIGHT_GOLD,
                        border: `1px solid ${GOLD}`,
                        color: GOLD,
                        fontWeight: 700,
                        fontFamily: "Playfair Display, Georgia, serif",
                        display: "flex",
                        justifyContent:
                          "center",
                        alignItems:
                          "center",
                      }}
                    >
                      {
                        testimonial.initials
                      }
                    </div>

                    <div>
                      <div style={{ fontWeight: 600, color: NAVY, fontSize: 15 }}>
                        {
                          testimonial.name
                        }
                      </div>

                      <div
                        style={{
                          fontSize: 12,
                          color: "#77726b",
                        }}
                      >
                        {
                          testimonial.role
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            )
          )}
        </div>
      </div>
    </section>
  );
}