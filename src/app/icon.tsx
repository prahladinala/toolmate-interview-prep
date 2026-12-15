import { ImageResponse } from "next/og"

export function generateImageMetadata() {
  return [
    {
      contentType: "image/png",
      size: { width: 192, height: 192 },
      id: "192",
    },
    {
      contentType: "image/png",
      size: { width: 512, height: 512 },
      id: "512",
    },
  ]
}

export default async function Icon({
  id,
}: {
  id: Promise<string>
}) {
  const iconId = await id
  const px = iconId === "512" ? 512 : 192
  const radius = Math.round(px * 0.22)
  const fontSize = Math.round(px * 0.42)
  const subFontSize = Math.round(px * 0.14)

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
          borderRadius: `${radius}px`,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: `${fontSize}px`,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          TM
        </div>
        <div
          style={{
            fontSize: `${subFontSize}px`,
            fontWeight: 700,
            opacity: 0.9,
            marginTop: `${Math.round(px * 0.04)}px`,
            letterSpacing: "0.08em",
          }}
        >
          PREP
        </div>
      </div>
    ),
    {
      width: px,
      height: px,
    }
  )
}
