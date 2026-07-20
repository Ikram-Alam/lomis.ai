export function ogTemplate({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0B1B33",
        padding: "80px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 160,
          width: 560,
          height: 220,
          borderRadius: "50%",
          border: "3px solid rgba(255,255,255,0.15)",
          transform: "rotate(-12deg)",
          display: "flex",
        }}
      />

      <div style={{ display: "flex" }}>
        <span
          style={{
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#E2A53A",
          }}
        >
          {eyebrow}
        </span>
      </div>

      <div style={{ display: "flex", maxWidth: 920 }}>
        <span
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#FFFFFF",
          }}
        >
          {title}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: 32,
            height: 32,
            backgroundColor: "#FFFFFF",
            transform: "rotate(45deg)",
            marginRight: 24,
            display: "flex",
          }}
        />
        <span style={{ fontSize: 32, fontWeight: 700, color: "#FFFFFF" }}>
          Lomis<span style={{ color: "#E2A53A" }}>.AI</span>
        </span>
      </div>
    </div>
  );
}

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
