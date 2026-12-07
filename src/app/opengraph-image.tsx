import { ImageResponse } from "next/og";

export const alt = "HACKFORGE — Find Your People. Build Your Team. Win Together.";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#080808",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(229, 27, 43, 0.36) 0%, rgba(143, 16, 26, 0.16) 35%, transparent 65%), radial-gradient(circle at 15% 88%, rgba(143, 16, 26, 0.24) 0%, transparent 55%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <svg width="44" height="44" viewBox="0 0 36 36" fill="none">
              <path d="M6 6H12.5V30H6V6Z" fill="#FFFFFF" />
              <path d="M23.5 6H30V30H23.5V6Z" fill="#8F101A" />
              <path d="M12.5 14.5L23.5 10.5V17.5L12.5 21.5V14.5Z" fill="#E51B2B" />
              <path d="M26.75 6H30V11L23.5 13.5V8.5L26.75 6Z" fill="#E51B2B" />
            </svg>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
              }}
            >
              HACKFORGE
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "9999px",
              border: "1px solid rgba(229, 27, 43, 0.45)",
              backgroundColor: "rgba(229, 27, 43, 0.12)",
              padding: "10px 20px",
              fontSize: "15px",
              fontWeight: 600,
              color: "#FFFFFF",
            }}
          >
            OPEN HACKATHON COMMUNITY
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Find Your People.</span>
            <span style={{ color: "#E51B2B" }}>Build Your Team.</span>
            <span>Win Together.</span>
          </div>
          <p
            style={{
              fontSize: "24px",
              color: "#A0A0A0",
              margin: 0,
              maxWidth: "860px",
              lineHeight: 1.35,
            }}
          >
            Discover compatible teammates at your college or globally, match on
            skills &amp; availability, and ship cross-college hackathon projects.
          </p>
        </div>

        {/* Bottom Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#A0A0A0",
          }}
        >
          <span>MY COLLEGE · EXPLORE EVERYONE · CROSS-COLLEGE TEAMS</span>
          <span style={{ color: "#E51B2B", fontWeight: 700 }}>
            Find Your Team →
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
