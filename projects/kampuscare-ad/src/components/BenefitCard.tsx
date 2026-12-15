import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme, EMOJI_FONT } from "../theme";

export const BenefitCard: React.FC<{
  emoji: string;
  title: string;
  sub: string;
  delay: number;
  from: number;
}> = ({ emoji, title, sub, delay, from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.7, stiffness: 110 } });
  const x = interpolate(s, [0, 1], [from, 0]);
  const opacity = interpolate(s, [0, 1], [0, 1]);

  return (
    <div
      style={{
        width: 760,
        display: "flex",
        alignItems: "center",
        gap: 26,
        background: "rgba(255,255,255,0.10)",
        border: "1px solid rgba(199,210,254,0.30)",
        borderRadius: 30,
        padding: "30px 34px",
        boxShadow: "0 26px 60px rgba(0,0,0,0.3)",
        opacity,
        transform: `translateX(${x}px)`,
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        style={{
          width: 110,
          height: 110,
          borderRadius: 28,
          background: "linear-gradient(135deg,#4F46E5,#0EA5E9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 58,
          fontFamily: EMOJI_FONT,
          flexShrink: 0,
          boxShadow: "0 16px 34px rgba(79,70,229,0.5)",
        }}
      >
        {emoji}
      </div>
      <div>
        <div style={{ fontFamily: theme.fontFamily, fontWeight: 900, fontSize: 46, color: "#FFFFFF", letterSpacing: -1 }}>
          {title}
        </div>
        <div style={{ fontFamily: theme.fontFamily, fontWeight: 600, fontSize: 28, color: "#C7D2FE", marginTop: 6 }}>
          {sub}
        </div>
      </div>
    </div>
  );
};
