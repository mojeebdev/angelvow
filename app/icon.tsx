import { ImageResponse } from "next/og"

export const size = { width: 32, height: 32 }
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#0D1117",
          borderRadius: 7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="26" height="26" viewBox="0 0 200 200">
          <polygon points="100,18 149,46 149,102 100,130 51,102 51,46"
            fill="none" stroke="#F5A623" strokeWidth="10"/>
          <polygon points="100,42 121,54 121,78 100,90 79,78 79,54"
            fill="none" stroke="#F5A623" strokeWidth="5" opacity="0.55"/>
          <path d="M51,74 Q20,52 10,72 Q22,88 49,84"
            fill="none" stroke="#F5A623" strokeWidth="7" strokeLinecap="round"/>
          <path d="M149,74 Q180,52 190,72 Q178,88 151,84"
            fill="none" stroke="#F5A623" strokeWidth="7" strokeLinecap="round"/>
          <circle cx="100" cy="66" r="10" fill="#F5A623"/>
        </svg>
      </div>
    ),
    { ...size }
  )
}
