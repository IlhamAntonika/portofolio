import React from "react";
import { theme } from "../theme";

export type RoomState = "empty" | "busy" | "upcoming" | "maintenance";

const STATUS: Record<RoomState, { label: string; color: string; bg: string; dot: string }> = {
  empty: { label: "Kosong", color: "#15803D", bg: "#DCFCE7", dot: "#22C55E" },
  busy: { label: "Digunakan", color: "#B91C1C", bg: "#FEE2E2", dot: "#EF4444" },
  upcoming: { label: "Akan Datang", color: "#B45309", bg: "#FEF3C7", dot: "#F59E0B" },
  maintenance: { label: "Maintenance", color: "#475569", bg: "#E2E8F0", dot: "#64748B" },
};

export const RoomStatusCard: React.FC<{
  name: string;
  meta: string;
  status: RoomState;
  style?: React.CSSProperties;
}> = ({ name, meta, status, style }) => {
  const s = STATUS[status];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#FFFFFF",
        borderRadius: 22,
        padding: "22px 24px",
        boxShadow: "0 10px 24px rgba(30,41,59,0.08)",
        border: "1px solid #EEF2F7",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 16,
            background: "#EEF2FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
          }}
        >
          🚪
        </div>
        <div>
          <div
            style={{
              fontFamily: theme.fontFamily,
              fontWeight: 800,
              fontSize: 30,
              color: theme.colors.ink,
              lineHeight: 1.1,
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontFamily: theme.fontFamily,
              fontSize: 21,
              color: theme.colors.muted,
              marginTop: 4,
            }}
          >
            {meta}
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          background: s.bg,
          color: s.color,
          borderRadius: 999,
          padding: "10px 18px",
          fontFamily: theme.fontFamily,
          fontWeight: 800,
          fontSize: 21,
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: s.dot }} />
        {s.label}
      </div>
    </div>
  );
};