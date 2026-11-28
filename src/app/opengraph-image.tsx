import { ImageResponse } from "next/og";

export const alt = "PT. Honicel Indonesia — First in Paper Honeycomb Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG image otomatis (1200×630) untuk share di sosial media & WhatsApp. */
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
          padding: 72,
          backgroundColor: "#ffffff",
          backgroundImage:
            "linear-gradient(135deg, #F8FAFC 0%, #ffffff 55%, #E9F2FF 100%)",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Header: logo mark + brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 56,
                height: 56,
                marginRight: 20,
                backgroundColor: "#1677FF",
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: 32,
                fontWeight: 800,
              }}
            >
              H
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                color: "#2B394A",
              }}
            >
              <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>
                PT. Honicel Indonesia
              </div>
              <div style={{ fontSize: 20, color: "#64748B" }}>
                Dutch Technology • Since 1956
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "#E8F1FF",
              color: "#1677FF",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            FSC® AVAILABLE
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: "#1677FF",
                marginRight: 14,
              }}
            />
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#1677FF",
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              First in Paper Honeycomb Technology
            </div>
          </div>

          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              color: "#2B394A",
              lineHeight: 1.05,
              letterSpacing: -3,
            }}
          >
            Global Expertise,
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              color: "#1677FF",
              lineHeight: 1.05,
              letterSpacing: -3,
            }}
          >
            Local Strength.
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E2E8F0",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", fontSize: 24, color: "#475569" }}>
            Paper Honeycomb Core • Packaging • Pallets • Angle Boards
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#2B394A",
            }}
          >
            honicelindonesia.co.id
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
