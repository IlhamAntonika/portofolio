import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";
import { RoomStatusCard, RoomState } from "./RoomStatusCard";

const ROOMS: { name: string; meta: string; status: RoomState }[] = [
  { name: "Lab Komputer 1", meta: "Gedung A · Lt. 2", status: "empty" },
  { name: "Ruang 204", meta: "Gedung B · Lt. 2", status: "busy" },
  { name: "Ruang 102", meta: "Gedung A · Lt. 1", status: "maintenance" },
];

export const AppScreen: React.FC<{ sheetAt?: number }> = ({ sheetAt = 78 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = 1 + Math.sin(frame / 7) * 0.02;

  const sheetSpring = spring({
    frame: frame - sheetAt,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 110 },
  });
  const sheetY = interpolate(sheetSpring, [0, 1], [780, 0]);
  const sent = frame >= sheetAt + 34;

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
      <div
        style={{
          padding: "40px 34px 0 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontSize: 24, color: theme.colors.muted, fontWeight: 600 }}>
            Halo, Fiqri 👋
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: theme.colors.ink,
              letterSpacing: -1,
              marginTop: 2,
            }}
          >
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

      {/* section title */}
      <div
        style={{
          padding: "34px 34px 18px 34px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 800, color: theme.colors.ink }}>
          Status Ruang Kelas
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: theme.colors.indigo }}>
          Real-time
        </div>
      </div>

      {/* room cards */}
      <div style={{ padding: "0 34px", display: "flex", flexDirection: "column", gap: 18 }}>
        {ROOMS.map((r, i) => {
          const s = spring({
            frame: frame - 6 - i * 6,
            fps,
            config: { damping: 14, mass: 0.6, stiffness: 130 },
          });
          return (
            <div
              key={r.name}
              style={{
                opacity: interpolate(s, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
              }}
            >
              <RoomStatusCard name={r.name} meta={r.meta} status={r.status} />
            </div>
          );
        })}
      </div>

      {/* report CTA button */}
      <div style={{ padding: "26px 34px 0 34px" }}>
        <div
          style={{
            transform: `scale(${pulse})`,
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
            boxShadow: "0 18px 40px rgba(79,70,229,0.4)",
          }}
        >
          🛠️ Lapor Kerusakan
        </div>
      </div>

      {/* report sheet */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 780,
          transform: `translateY(${sheetY}px)`,
          background: "#FFFFFF",
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          boxShadow: "0 -20px 60px rgba(15,23,42,0.25)",
          padding: "30px 40px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: 90,
            height: 10,
            borderRadius: 6,
            background: "#E2E8F0",
            margin: "0 auto 26px auto",
          }}
        />
        <div style={{ fontSize: 36, fontWeight: 900, color: theme.colors.ink }}>
          Lapor Kerusakan
        </div>
        <div style={{ fontSize: 23, color: theme.colors.muted, marginTop: 8 }}>
          Foto · Lokasi otomatis · Status tuntas
        </div>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            gap: 20,
            alignItems: "center",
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
            }}
          >
            📷
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 27, fontWeight: 800, color: theme.colors.ink }}>
              AC Mati & Bising
            </div>
            <div style={{ fontSize: 22, color: theme.colors.muted, marginTop: 8 }}>
              📍 Lab Komputer 1
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 34,
            borderRadius: 24,
            padding: "28px 28px",
            textAlign: "center",
            fontSize: 31,
            fontWeight: 800,
            color: "#FFFFFF",
            background: sent
              ? `linear-gradient(135deg,#16A34A,#22C55E)`
              : `linear-gradient(135deg,${theme.colors.indigo},${theme.colors.sky})`,
            boxShadow: sent
              ? "0 18px 40px rgba(34,197,94,0.4)"
              : "0 18px 40px rgba(79,70,229,0.4)",
            transform: sent ? `scale(${1 + Math.sin((frame - 12) / 5) * 0.02})` : "none",
          }}
        >
          {sent ? "✅ Laporan Terkirim!" : "Kirim Laporan · 1 Tap"}
        </div>
      </div>
    </div>
  );
};