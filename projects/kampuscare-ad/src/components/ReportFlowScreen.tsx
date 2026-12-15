import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { RoomStatusCard } from "./RoomStatusCard";

const CHIPS = [
  { key: "ac", label: "❄️ AC", at: 120 },
  { key: "kursi", label: "🪑 Kursi", at: 132 },
  { key: "proyektor", label: "📽️ Proyektor", at: 144 },
];

const SHEET_AT = 84;
const CHIP_START = 120;
const PHOTO_AT = 210;
const SEND_PRESS_AT = 296;
const SENT_AT = 330;

export const ReportFlowScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sheetS = spring({ frame: frame - SHEET_AT, fps, config: { damping: 16, mass: 0.85, stiffness: 110 } });
  const sheetY = interpolate(sheetS, [0, 1], [980, 0]);

  const tap = interpolate(frame, [52, 62, 74], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const chipS = (at: number) => spring({ frame: frame - at, fps, config: { damping: 14, mass: 0.6, stiffness: 150 } });

  const photoS = spring({ frame: frame - PHOTO_AT, fps, config: { damping: 15, mass: 0.7, stiffness: 120 } });

  const press = interpolate(frame, [SEND_PRESS_AT, SEND_PRESS_AT + 8, SEND_PRESS_AT + 20], [1, 0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sent = frame >= SENT_AT;

  const step = frame < CHIP_START ? 0 : frame < PHOTO_AT ? 1 : frame < SENT_AT ? 2 : 3;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(180deg,#F7F9FF 0%,#EEF2FF 100%)",
        position: "relative",
        overflow: "hidden",
        fontFamily: theme.fontFamily,
      }}
    >
      {/* app bar */}
      <div style={{ padding: "40px 34px 0 34px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 24, color: theme.colors.muted, fontWeight: 600 }}>Halo, Fiqri 👋</div>
          <div style={{ fontSize: 44, fontWeight: 900, color: theme.colors.ink, letterSpacing: -1, marginTop: 2 }}>
            KampusCare
          </div>
        </div>
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: 22,
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            boxShadow: "0 8px 20px rgba(30,41,59,0.1)",
          }}
        >
          🔔
        </div>
      </div>

      <div style={{ padding: "30px 34px 18px 34px", fontSize: 32, fontWeight: 800, color: theme.colors.ink }}>
        Status Ruang Kelas
      </div>
      <div style={{ padding: "0 34px", display: "flex", flexDirection: "column", gap: 16 }}>
        <RoomStatusCard name="Lab Komputer 1" meta="Gedung A · Lt. 2" status="empty" />
        <RoomStatusCard name="Ruang 204" meta="Gedung B · Lt. 2" status="busy" />
      </div>

      {/* highlight report button with tap indicator */}
      <div style={{ padding: "24px 34px 0 34px", position: "relative" }}>
        <div
          style={{
            background: `linear-gradient(135deg, ${theme.colors.indigo}, ${theme.colors.sky})`,
            color: "#FFFFFF",
            borderRadius: 24,
            padding: "30px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            fontSize: 32,
            fontWeight: 800,
            boxShadow: `0 18px 40px rgba(79,70,229,${0.35 + tap * 0.35})`,
            transform: `scale(${1 + tap * 0.05})`,
          }}
        >
          🛠️ Lapor Kerusakan
        </div>
        {tap > 0.05 && (
          <div
            style={{
              position: "absolute",
              right: 60,
              top: "50%",
              width: 90 + tap * 60,
              height: 90 + tap * 60,
              marginTop: -(45 + tap * 30),
              borderRadius: "50%",
              border: `6px solid rgba(255,255,255,${0.9 - tap * 0.6})`,
              opacity: tap,
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* report sheet */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 980,
          transform: `translateY(${sheetY}px)`,
          background: "#FFFFFF",
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          boxShadow: "0 -20px 60px rgba(15,23,42,0.25)",
          padding: "28px 40px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ width: 90, height: 10, borderRadius: 6, background: "#E2E8F0", margin: "0 auto 24px auto" }} />

        {/* step dots */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 22 }}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                width: i === step ? 46 : 16,
                height: 12,
                borderRadius: 6,
                background: i <= step ? theme.colors.indigo : "#CBD5E1",
                transition: "none",
              }}
            />
          ))}
        </div>

        <div style={{ fontSize: 36, fontWeight: 900, color: theme.colors.ink }}>Lapor Kerusakan</div>
        <div style={{ fontSize: 23, color: theme.colors.muted, marginTop: 6 }}>
          Foto · Lokasi otomatis · Status tuntas
        </div>

        {/* category chips */}
        <div style={{ marginTop: 26, display: "flex", gap: 14, flexWrap: "wrap" }}>
          {CHIPS.map((c, i) => {
            const s = chipS(c.at);
            const selected = i === 0 && frame >= c.at + 10;
            return (
              <div
                key={c.key}
                style={{
                  opacity: interpolate(s, [0, 1], [0, 1]),
                  transform: `scale(${interpolate(s, [0, 1], [0.8, 1])})`,
                  padding: "16px 24px",
                  borderRadius: 999,
                  fontSize: 27,
                  fontWeight: 800,
                  color: selected ? "#FFFFFF" : theme.colors.ink,
                  background: selected ? `linear-gradient(135deg,${theme.colors.indigo},${theme.colors.sky})` : "#F1F5F9",
                  border: `2px solid ${selected ? "transparent" : "#E2E8F0"}`,
                }}
              >
                {c.label}
              </div>
            );
          })}
        </div>

        {/* photo + location */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            gap: 20,
            alignItems: "center",
            opacity: interpolate(photoS, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(photoS, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: 24,
              background: "linear-gradient(135deg,#E0E7FF,#BAE6FD)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 62,
              flexShrink: 0,
            }}
          >
            📷
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 27, fontWeight: 800, color: theme.colors.ink }}>AC Mati & Bising</div>
            <div style={{ fontSize: 22, color: theme.colors.muted, marginTop: 8 }}>📍 Lab Komputer 1 (otomatis)</div>
          </div>
        </div>

        {/* send button */}
        <div
          style={{
            marginTop: 32,
            borderRadius: 24,
            padding: "28px 28px",
            textAlign: "center",
            fontSize: 31,
            fontWeight: 800,
            color: "#FFFFFF",
            background: sent
              ? "linear-gradient(135deg,#16A34A,#22C55E)"
              : `linear-gradient(135deg,${theme.colors.indigo},${theme.colors.sky})`,
            boxShadow: sent ? "0 18px 40px rgba(34,197,94,0.4)" : "0 18px 40px rgba(79,70,229,0.4)",
            transform: `scale(${sent ? 1 + Math.sin((frame - SENT_AT) / 5) * 0.02 : press})`,
            opacity: interpolate(photoS, [0, 1], [0, 1]),
          }}
        >
          {sent ? "✅ Laporan Terkirim!" : "Kirim · 1 Tap"}
        </div>
      </div>
    </div>
  );
};
