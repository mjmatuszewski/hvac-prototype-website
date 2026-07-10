import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { COMPANY_NAME, COMPANY_TAGLINE, COMPANY_PHONE } from "@/lib/constants";

export const runtime = "nodejs";
export const alt = `${COMPANY_NAME} — Emergency HVAC Repair, Greater Boston`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FLAME_PATH =
  "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z";

export default async function Image() {
  const [archivoBlack, plexMedium] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Archivo-Black.ttf")),
    readFile(join(process.cwd(), "assets/fonts/IBMPlexSans-Medium.ttf")),
  ]);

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
          gap: 28,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, #0F2D4C 0%, #070F1A 70%)",
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,107,53,0.12)",
          }}
        >
          <svg
            width="76"
            height="76"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FF6B35"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={FLAME_PATH} />
          </svg>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Archivo Black",
            fontSize: 68,
            color: "#F5F7FA",
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          {COMPANY_NAME}
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "IBM Plex Sans",
            fontWeight: 500,
            fontSize: 30,
            color: "#C4CEDA",
            textAlign: "center",
          }}
        >
          {COMPANY_TAGLINE}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "14px 32px",
            borderRadius: 9999,
            background: "#FF6B35",
            color: "#0B1220",
            fontFamily: "Archivo Black",
            fontSize: 28,
          }}
        >
          {COMPANY_PHONE}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo Black", data: archivoBlack, weight: 900, style: "normal" },
        { name: "IBM Plex Sans", data: plexMedium, weight: 500, style: "normal" },
      ],
    }
  );
}
