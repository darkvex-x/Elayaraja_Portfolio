import { ImageResponse } from "next/og";

export const alt = "Elayaraja G — Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(0, 255, 204, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(0, 255, 204, 0.10), transparent 40%)",
          padding: "72px",
          fontFamily: "sans-serif",
          color: "#ededed",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            color: "#00ffcc",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: "#00ffcc",
            }}
          />
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Elayaraja G
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#a3a3a3",
              maxWidth: "880px",
              lineHeight: 1.35,
            }}
          >
            B.Tech CSE (Applied AI) Student · Building practical web apps with
            React, Next.js, Tailwind CSS &amp; Firebase
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#737373",
          }}
        >
          <span>github.com/darkvex-x</span>
          <span style={{ color: "#00ffcc" }}>Tamil Nadu, India</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
