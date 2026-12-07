import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

// Image d'aperçu pour les partages (LinkedIn, Discord, X…). Les réseaux n'acceptent pas le SVG.
export const alt = `${profile.name} - ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e0e0e",
          border: "8px solid #f0d784",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 700 }}>{profile.name}</div>
        <div
          style={{
            width: 420,
            height: 4,
            margin: "28px 0",
            background:
              "linear-gradient(90deg, transparent, #f0d784, transparent)",
          }}
        />
        <div style={{ fontSize: 56, color: "#f0d784" }}>{profile.role}</div>
      </div>
    ),
    size,
  );
}
