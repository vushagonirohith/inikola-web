import { ImageResponse } from "next/og";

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
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background:
            "radial-gradient(circle at 20% 10%, rgba(37,99,235,0.22), transparent 55%), radial-gradient(circle at 85% 25%, rgba(0,0,0,0.06), transparent 60%), linear-gradient(180deg, #ffffff, #ffffff)",
          color: "#0a0a0a",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 22, opacity: 0.7 }}>INIKOLA</div>

        <div
          style={{
            marginTop: 18,
            fontSize: 62,
            fontWeight: 700,
            lineHeight: 1.06,
          }}
        >
          Human-centered AI,
          <br />
          built for real life.
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 26,
            opacity: 0.75,
            maxWidth: 820,
          }}
        >
          Smart living • Education institutions • Business automation
        </div>

        <div style={{ marginTop: 42, display: "flex", gap: 12 }}>
          <div
            style={{
              padding: "12px 18px",
              borderRadius: 999,
              background: "#0a0a0a",
              color: "white",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            inikola.com
          </div>

          <div
            style={{
              padding: "12px 18px",
              borderRadius: 999,
              border: "1px solid rgba(0,0,0,0.12)",
              background: "rgba(255,255,255,0.7)",
              fontSize: 18,
              fontWeight: 600,
              color: "#0a0a0a",
            }}
          >
            Reliable • Calm • Responsible
          </div>
        </div>
      </div>
    ),
    size
  );
}
