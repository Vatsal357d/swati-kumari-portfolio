import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";

import {
  SERVICES,
} from "../data/data";

import {
  GOLD,
  NAVY,
  LIGHT_GOLD,
} from "../constants";

export default function Services({
  scrollTo,
}) {
  return (
    <section
      id="Services"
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
            label="What I Offer"
            title="Services & Expertise"
          />
        </FadeIn>

        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3, 1fr)",
            gap: 28,
          }}
        >
          {SERVICES.map(
            (service, index) => (
              <FadeIn
                key={service.title}
                delay={index * 0.1}
              >
                <div className="service-card" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 14,
                        background: LIGHT_GOLD,
                        border: `1px solid ${GOLD}`,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontSize: 28,
                        marginBottom: 24,
                      }}
                    >
                      {service.icon}
                    </div>

                    <h3
                      style={{
                        fontSize: 22,
                        color: NAVY,
                        marginBottom: 12,
                      }}
                    >
                      {service.title}
                    </h3>

                    <div
                      style={{
                        width: 36,
                        height: 2,
                        background: GOLD,
                        marginBottom: 16,
                      }}
                    />

                    <p
                      style={{
                        color: "#66625c",
                        lineHeight: 1.8,
                        fontSize: 14,
                      }}
                    >
                      {service.desc}
                    </p>
                  </div>

                  <button
                    className="btn-gold"
                    style={{
                      marginTop: 28,
                      width: "100%",
                    }}
                    onClick={() =>
                      scrollTo(
                        "Contact"
                      )
                    }
                  >
                    Enquire Now
                  </button>
                </div>
              </FadeIn>
            )
          )}
        </div>
      </div>
    </section>
  );
}