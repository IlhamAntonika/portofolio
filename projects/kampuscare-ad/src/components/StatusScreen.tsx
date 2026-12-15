import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { RoomStatusCard, RoomState } from "./RoomStatusCard";

const ROOMS: { name: string; meta: string; status: RoomState }[] = [
  { name: "Lab Komputer 1", meta: "Gedung A · Lt. 2", status: "empty" },
  { name: "Ruang 204", meta: "Gedung B · Lt. 2", status: "busy" },
  { name: "Ruang 102", meta: "Gedung A · Lt. 1", status: "maintenance" },
  { name: "Ruang 305", meta: "Gedung C · Lt. 3", status: "upcoming" },
];

export const StatusScreen: React.FC<{ changeAt?: number }> = ({ changeAt = 150 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const live = 1 + Math.sin(frame / 6) * 0.06;
  const flipped = frame >= changeAt;
  const flash = flipped
    ? interpolate(frame, [changeAt, changeAt + 6, changeAt + 40], [0, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const toastS = spring({
    frame: frame - (changeAt + 8),
    fps,
    config: { damping: 15, mass: 0.7, stiffness: 130 },
  });
  const toastY = interpolate(toastS, [0, 1], [-90, 0]);
  const toastOpacity = interpolate(toastS, [0, 1], [0, 1]);

  const updating = frame >= changeAt - 22 && frame < changeAt;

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

      {/* section title */}
      <div style={{ padding: "34px 34px 18px 34px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontSize: 32, fontWeight: 800, color: theme.colors.ink }}>Status Ruang Kelas</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, fontWeight: 800, color: theme.colors.indigo }}>
          <span style={{ width: 14, height: 14, borderRadius: 7, background: "#22C55E", transform: `scale(${live})`, display: "inline-block" }} />
          {updating ? "Memperbarui…" : "Real-time"}
        </div>
      </div>

      {/* toast */}
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 34,
          right: 34,
          transform: `translateY(${toastY}px)`,
          opacity: toastOpacity,
          background: "#0F172A",
          color: "#FFFFFF",
          borderRadius: 20,
          padding: "20px 26px",
          fontSize: 25,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          gap: 14,
          boxShadow: "0 18px 40px rgba(15,23,42,0.35)",
        }}
      >
        🔄 Data diperbarui baru saja
      </div>

      {/* room cards */}
      <div style={{ padding: "0 34px", display: "flex", flexDirection: "column", gap: 18 }}>
        {ROOMS.map((r, i) => {
          const isFlipCard = i === 1;
          const status: RoomState = isFlipCard && flipped ? "empty" : r.status;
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
                transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px) scale(${isFlipCard ? 1 + flash * 0.04 : 1})`,
                borderRadius: 22,
                boxShadow: isFlipCard && flash > 0 ? `0 0 0 ${6 * flash}px rgba(34,197,94,${0.5 * flash})` : "none",
              }}
            >
              <RoomStatusCard name={r.name} meta={r.meta} status={status} />
            </div>
          );
        })}
      </div>

      {/* report CTA button (dimmed, not the focus here) */}
      <div style={{ padding: "26px 34px 0 34px" }}>
        <div
          style={{
            background: "#EEF2FF",
            color: theme.colors.indigo,
            borderRadius: 24,
            padding: "30px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            fontSize: 32,
            fontWeight: 800,
            border: `2px solid ${theme.colors.indigo}22`,
          }}
        >
          🛠️ Lapor Kerusakan
        </div>
      </div>
    </div>
  );
};
