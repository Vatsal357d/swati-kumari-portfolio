import { GOLD } from "../constants";

export default function GoldDivider() {
  return (
    <div
      style={{
        width: 64,
        height: 3,
        background: `linear-gradient(90deg, ${GOLD}, #e8c97a)`,
        borderRadius: 2,
        margin: "16px auto 32px",
      }}
    />
  );
}