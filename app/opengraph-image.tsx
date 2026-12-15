import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Prynto self-service printing kiosk. Scan. Upload. Print.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/kiosk.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0F1B2D", color: "#fff" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 72 }}>
          <div style={{ fontSize: 40, color: "#FFC845" }}>Prynto</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 1.05, letterSpacing: -4, marginTop: 20 }}>
            <span>Scan.</span>
            <span>Upload.</span>
            <span>Print.</span>
          </div>
          <div style={{ fontSize: 28, marginTop: 28 }}>Self-service printing kiosks in Kolkata</div>
        </div>
        <img alt="" src={`data:image/jpeg;base64,${photo}`} width={504} height={630} />
      </div>
    ),
    size,
  );
}
