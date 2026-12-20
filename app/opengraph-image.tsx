import { ImageResponse } from "next/og"

import { study } from "@/lib/study"

export const alt =
  "The Stillness Paradox, independent survey research by Rushil Mahadevu"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  const finding = study.findings[0]

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 70,
          background: "#193e9e",
          color: "#f4f8ff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <span style={{ color: "#dbe8ff", fontSize: 23 }}>
            Independent survey research
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 24,
              marginBottom: 28,
              fontSize: 87,
              lineHeight: 1,
              letterSpacing: -4,
            }}
          >
            <span>The Stillness</span>
            <span style={{ color: "#b9d4ff" }}>Paradox</span>
          </div>
          <span style={{ fontSize: 22 }}>
            Rushil Mahadevu · {study.respondents} survey responses
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 370,
            padding: 28,
            background: "#0e234f",
            color: "#b9d4ff",
          }}
        >
          <span style={{ fontSize: 62 }}>{finding.value}</span>
          <span style={{ fontSize: 19 }}>{finding.label}</span>
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 22 }}
          >
            {Array.from({ length: study.respondents }, (_, index) => (
              <div
                key={index}
                style={{
                  width: 13,
                  height: 13,
                  border: "1px solid #b9d4ff",
                  background: index < finding.count ? "#b9d4ff" : "transparent",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    size
  )
}
