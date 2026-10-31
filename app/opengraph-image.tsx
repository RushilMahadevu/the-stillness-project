import { ImageResponse } from "next/og"

export const alt =
  "The Stillness Project — a completed survey study by Rushil Mahadevu"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f6f5ef",
          color: "#28392f",
          display: "flex",
          padding: "64px",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", fontSize: 19, letterSpacing: 3 }}>
          THE STILLNESS PROJECT
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "serif",
            fontSize: 92,
            lineHeight: 1.08,
            letterSpacing: -4,
          }}
        >
          <span>Making room</span>
          <span style={{ color: "#526b49", fontStyle: "italic" }}>
            for stillness.
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 21,
            color: "#60685e",
          }}
        >
          <span>109 survey responses · Study concluded · Paper written</span>
          <span>Rushil Mahadevu</span>
        </div>
        <div
          style={{
            position: "absolute",
            display: "flex",
            right: 90,
            top: 135,
            width: 290,
            height: 290,
            borderRadius: "50%",
            border: "1px solid #bcc5ae",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 210,
              height: 210,
              borderRadius: "50%",
              border: "1px solid #a6b395",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 130,
                height: 130,
                borderRadius: "50%",
                border: "1px solid #8d9f7c",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  background: "#75836a",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    size
  )
}
