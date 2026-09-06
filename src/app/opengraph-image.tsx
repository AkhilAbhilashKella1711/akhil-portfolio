import { ImageResponse } from "next/og";
import { PERSON } from "@/data/content";

// Required for `output: "export"` — the OG card is baked at build time.
export const dynamic = "force-static";

export const alt = `${PERSON.name} — ${PERSON.title} at ${PERSON.company}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MARK = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2Ij4KICA8ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4MT0iMTAiIHkxPSIxMCIgeDI9IjU0IiB5Mj0iNTQiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjOEI3NUZGIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMkZFNkQ2Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTQiIGZpbGw9IiMwNjA3MEIiLz4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9InVybCgjZykiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgICA8ZyBzdHJva2Utd2lkdGg9IjYiPjxwYXRoIGQ9Ik0xMSA1NCBMMjkgMjIiLz48cGF0aCBkPSJNMjkgMjIgTDI5IDU0Ii8+CiAgICAgIDxwYXRoIGQ9Ik0xNy42IDQ0LjcgTDI5IDQ0LjciLz48cGF0aCBkPSJNMjkgMzcuMiBMNDcgMjIiLz48cGF0aCBkPSJNMjkgMzcuMiBMNDkgNTQiLz48L2c+CiAgICA8cGF0aCBzdHJva2Utd2lkdGg9IjUiIGQ9Ik0yMyAxNy41IEwyOSAxMC41IEwzNSAxNy41Ii8+PC9nPjwvc3ZnPg==";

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
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* the AK mark, inlined so the card stays a single static asset */}
          <img src={MARK} width={64} height={64} alt="" />
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#848C9E" }}>
            HYDERABAD, INDIA · PORTFOLIO
          </div>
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
