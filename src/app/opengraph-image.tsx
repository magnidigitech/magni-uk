import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Magni Digitech UK — Creative, Digital Marketing & Technology Agency";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F5F1",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: "#111110" }}>
            MAGNI DIGITECH · UK
          </div>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: "#C2302A",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              color: "#111110",
            }}
          >
            We build brands, digital experiences and better businesses.
          </div>
          <div style={{ fontSize: 26, color: "#4A4945" }}>
            Edinburgh, Scotland · uk.magnidigitech.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
