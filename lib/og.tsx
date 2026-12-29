import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";
import type { Lang } from "@/lib/content";

// Shared by the EN and DE route groups, each has its own opengraph-image.tsx calling this
export function renderOGImage(lang: Lang = "en") {
  const tags = lang === "de"
    ? ["Linux", "Infrastruktur", "Automatisierung", "DKFZ"]
    : ["Linux", "Infrastructure", "Automation", "DKFZ"];
  const bgData = fs.readFileSync(path.join(process.cwd(), "public/bg.jpg"));
  const bgBase64 = `data:image/jpeg;base64,${bgData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        }}
      >
        {/* background image, Satori needs a plain img */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgBase64}
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* soft overlay, text is dark so the light left side stays light */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
          display: "flex",
        }} />

        {/* content */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: "64px 80px 0" }}>
          {/* name */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "108px", fontWeight: 800, color: "#141414", letterSpacing: "-0.04em", lineHeight: 0.95 }}>
              Johannes
            </span>
            <span style={{ fontSize: "108px", fontWeight: 800, color: "#141414", letterSpacing: "-0.04em", lineHeight: 0.95 }}>
              Nguyen
            </span>
          </div>

          {/* bottom section on its own band: the lower half of the photo is dark, so dark grey tags
              and the translucent domain would otherwise disappear into it */}
          <div style={{
            display: "flex", flexDirection: "column", gap: "18px",
            margin: "0 -80px", padding: "26px 80px 30px",
            background: "rgba(250,248,245,0.94)",
            borderTop: "1px solid rgba(20,20,20,0.14)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", gap: "10px" }}>
                  {tags.map((tag) => (
                    <div
                      key={tag}
                      style={{
                        fontSize: "16px", fontWeight: 700,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                        color: "#141414", border: "1px solid rgba(20,20,20,0.5)",
                        padding: "8px 20px", display: "flex",
                      }}
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
              <span style={{ fontSize: "14px", color: "#4a4a4a", letterSpacing: "0.05em" }}>
                {lang === "de" ? "j551n.com/de" : "j551n.com"}
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
