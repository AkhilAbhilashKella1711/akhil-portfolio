import { ImageResponse } from "next/og";
import { PERSON } from "@/data/content";

// Required for `output: "export"` — the OG card is baked at build time.
export const dynamic = "force-static";

export const alt = `${PERSON.name} — ${PERSON.title} at ${PERSON.company}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#06070B",
          padding: 72,
          color: "#EDEFF5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -180,
            width: 720,
            height: 720,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(139,117,255,0.55), rgba(47,230,214,0.10) 55%, transparent 70%)",
          }}
        />
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#848C9E" }}>
          HYDERABAD, INDIA · PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            AKHIL
          </div>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            ABHILASH K
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#B9BFCE", maxWidth: 900 }}>
            {`${PERSON.title} at ${PERSON.company} — agentic AI, Python backends, Graph + Vector RAG.`}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: "#848C9E" }}>
          github.com/AkhilAbhilashKella1711
        </div>
      </div>
    ),
    size,
  );
}
