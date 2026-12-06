import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function renderOgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F5EFE3", padding: 72, color: "#171717" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 84, height: 84, borderRadius: 20, background: "#171717", color: "#F5EFE3", fontSize: 40, fontWeight: 800 }}>BSD</div>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 600 }}>Bitcoin Student Developers</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 120, height: 10, background: "#F15A24", marginBottom: 36 }} />
          <div style={{ display: "flex", fontSize: 80, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>Learn Bitcoin. Build What Matters. Contribute to Open Source.</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#71685E" }}>Pathways, resources and a network of student developers across Africa.</div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

export function renderIcon(size: number) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#171717", borderRadius: size * 0.22, position: "relative", color: "#F5EFE3", fontSize: size * 0.62, fontWeight: 800 }}>
        B
        <div style={{ position: "absolute", right: size * 0.16, bottom: size * 0.16, width: size * 0.2, height: size * 0.2, borderRadius: size, background: "#F15A24" }} />
      </div>
    ),
    { width: size, height: size },
  );
}
