import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0D1117",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <svg width="120" height="120" viewBox="0 0 200 200">
          <polygon points="100,18 149,46 149,102 100,130 51,102 51,46"
            fill="none" stroke="#F5A623" strokeWidth="6"/>
          <polygon points="100,42 121,54 121,78 100,90 79,78 79,54"
            fill="none" stroke="#F5A623" strokeWidth="3" opacity="0.55"/>
          <path d="M51,74 Q20,52 10,72 Q22,88 49,84"
            fill="none" stroke="#F5A623" strokeWidth="5" strokeLinecap="round"/>
          <path d="M149,74 Q180,52 190,72 Q178,88 151,84"
            fill="none" stroke="#F5A623" strokeWidth="5" strokeLinecap="round"/>
          <circle cx="100" cy="66" r="8" fill="#F5A623"/>
        </svg>
        <div style={{ fontSize: 80, color: "#F5A623", fontWeight: 300, letterSpacing: 8 }}>
          AngelVow
        </div>
        <div style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 10 }}>
          WISH · GIVE · FULFILL
        </div>
      </div>
    ),
    { ...size }
  )
}
