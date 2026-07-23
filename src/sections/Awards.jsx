import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";

import {
  AWARDS,
} from "../data/data";

import {
  GOLD,
  NAVY,
  LIGHT_GOLD,
} from "../constants";

export default function Awards() {
  return (
    <section
      id="Awards"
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
            label="Recognition"
            title="Awards & Accolades"
          />
        </FadeIn>

        <div
          className="awards-layout"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: 24,
          }}
        >
          {AWARDS.map(
            (award, index) => (
              <FadeIn
                key={award.title}
                delay={index * 0.08}
              >
                <div
                  className="award-item"
                  style={{
                    padding:
                      "28px 32px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius:
                        "50%",
                      background:
                        LIGHT_GOLD,
                      border: `1px solid ${GOLD}`,
                      display: "flex",
                      justifyContent:
                        "center",
                      alignItems:
                        "center",
                      fontSize: 24,
                      flexShrink: 0,
                    }}
                  >
                    {award.icon}
                  </div>

                  <div>
                    <div
                      style={{
                        color: GOLD,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: 2,
                        marginBottom: 6,
                      }}
                    >
                      {award.year}
                    </div>

                    <h4
                      style={{
                        color: NAVY,
                        fontSize: 19,
                        marginBottom: 8,
                      }}
                    >
                      {award.title}
                    </h4>

                    <p
                      style={{
                        color: "#66625c",
                        lineHeight: 1.7,
                        fontSize: 14,
                      }}
                    >
                      {award.body}
                    </p>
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