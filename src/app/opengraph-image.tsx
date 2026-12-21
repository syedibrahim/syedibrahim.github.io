import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Syed Ibrahim — Senior Software Engineer at Wayfair";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#020617",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#38bdf8", marginBottom: 24 }}>
          Senior Software Engineer @ Wayfair
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginBottom: 28 }}>
          Syed Ibrahim
        </div>
        <div style={{ fontSize: 36, color: "#94a3b8", lineHeight: 1.4 }}>
          Built data movement at Wayfair — data platform architecture,
          streaming systems &amp; data lineage at scale
        </div>
        <div style={{ fontSize: 26, color: "#64748b", marginTop: 40 }}>
          Beam · Kafka · Flink · DataHub · Dataplex · OpenLineage
        </div>
      </div>
    ),
    { ...size }
  );
}
