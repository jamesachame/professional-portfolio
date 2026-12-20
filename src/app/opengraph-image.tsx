import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: AI Automation Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#1e1e1d",
        color: "#e7e7d6",
      }}
    >
      <div style={{ fontSize: 26, letterSpacing: 4, color: "#d4a55a" }}>
        AI AUTOMATION ENGINEER · APPLIED AI
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.0,
          textTransform: "uppercase",
          maxWidth: 950,
        }}
      >
        I build AI systems that automate business operations.
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 28,
          color: "#bdbca9",
        }}
      >
        <span>{site.name}</span>
        <span>Projects · Case studies · Contact</span>
      </div>
    </div>,
    size,
  );
}
