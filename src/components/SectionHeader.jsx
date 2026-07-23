import GoldDivider from "./GoldDivider";
import { GOLD, NAVY } from "../constants";

export default function SectionHeader({
  label,
  title,
  light = false,
}) {
  return (
    <div style={{ textAlign: "center", marginBottom: 16 }}>
      <p
        style={{
          color: GOLD,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        {label}
      </p>

      <h2
        style={{
          fontSize: "clamp(28px,4vw,42px)",
          color: light ? "#fff" : NAVY,
          lineHeight: 1.25,
        }}
      >
        {title}
      </h2>

      <GoldDivider />
    </div>
  );
}