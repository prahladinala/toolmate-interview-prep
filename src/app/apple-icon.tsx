import { ImageResponse } from "next/og"

export const size = {
  width: 180,
  height: 180,
}

export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #9333ea 0%, #7e22ce 50%, #4c1d95 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: "76px",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          TM
        </div>
        <div
          style={{
            fontSize: "24px",
            fontWeight: 700,
            opacity: 0.9,
            marginTop: "8px",
            letterSpacing: "0.08em",
          }}
        >
          PREP
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
