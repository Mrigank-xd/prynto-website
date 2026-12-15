import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/config";

export const alt = `${site.name} self-service printing kiosk. Phone to paper in 60 seconds.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/kiosk-share.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FF5A1F", color: "#0E1016" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 72 }}>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 1.05, letterSpacing: -4, marginTop: 20 }}>
            <span>Phone to</span>
            <span>paper in</span>
            <span>60 seconds</span>
          </div>
          <div style={{ fontSize: 28, marginTop: 28 }}>Self-service printing kiosks in West Bengal</div>
        </div>
        <img alt="" src={`data:image/png;base64,${photo}`} width={241} height={630} style={{ marginRight: 110 }} />
      </div>
    ),
    size,
  );
}
