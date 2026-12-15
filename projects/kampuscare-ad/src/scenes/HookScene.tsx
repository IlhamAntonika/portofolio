import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { Caption } from "../components/Caption";
import { theme, EMOJI_FONT } from "../theme";

const DUR = 240;

const Door: React.FC<{
  label: string;
  frame: number;
  fps: number;
  delay: number;
  shake?: boolean;
}> = ({ label, frame, fps, delay, shake }) => {
  const s = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.7 } });
  const y = interpolate(s, [0, 1], [60, 0]);
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const bob = Math.sin((frame + delay) / 26) * 8;
  const shakeX = shake ? Math.sin((frame - 18) / 1.6) * 6 : 0;
  return (
    <div
      style={{
        width: 262,
        height: 400,
        borderRadius: 26,
        background: "linear-gradient(180deg,#3B0D0D,#180404)",
        border: "3px solid rgba(255,255,255,0.14)",
        boxShadow: "0 26px 60px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
        opacity,
        transform: `translateY(${y + bob}px) translateX(${shakeX}px)`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 18,
          right: 18,
          width: 22,
          height: 22,
          borderRadius: 11,
          background: "#EF4444",
          boxShadow: "0 0 0 6px rgba(239,68,68,0.25)",
        }}
      />
      <div style={{ fontSize: 96, fontFamily: EMOJI_FONT }}>🚪</div>
      <div
        style={{
          fontFamily: theme.fontFamily,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: 2,
          color: "#FCA5A5",
          background: "rgba(239,68,68,0.16)",
          border: "2px solid rgba(239,68,68,0.5)",
          borderRadius: 12,
          padding: "8px 16px",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // drifting students (full sweep over the scene)
  const studentX = interpolate(frame, [0, DUR], [-220, 1320]);
  const studentX2 = interpolate(frame, [0, DUR], [300, -1200]);

  return (
    <AbsoluteFill>
      <GradientBackground
        base="#2A0A0A"
        dark
        blobs={[
          { color: "#EF4444", x: 20, y: 25, size: 900, speed: 1.2 },
          { color: "#F97316", x: 85, y: 60, size: 800, speed: 0.8 },
          { color: "#7F1D1D", x: 50, y: 85, size: 1000, speed: 1 },
        ]}
      />

      <Caption
        text="Kelas penuh? 😩"
        highlight="penuh?"
        highlightColor="#FCA5A5"
        appear={4}
        disappear={132}
        top={250}
        fontSize={104}
        maxWidth={920}
      />
      <Caption
        text="Masih muter cari ruangan? 🚶"
        highlight="muter"
        highlightColor="#FDBA74"
        appear={150}
        top={250}
        fontSize={92}
        maxWidth={940}
      />

      <AbsoluteFill
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 30,
          paddingTop: 120,
        }}
      >
        <Door label="PENUH" frame={frame} fps={fps} delay={6} />
        <Door label="PENUH" frame={frame} fps={fps} delay={10} shake />
        <Door label="PENUH" frame={frame} fps={fps} delay={14} />
      </AbsoluteFill>

      {/* drifting students */}
      <div
        style={{
          position: "absolute",
          top: 1180,
          left: 0,
          transform: `translateX(${studentX}px)`,
          fontSize: 92,
          fontFamily: EMOJI_FONT,
          opacity: 0.9,
        }}
      >
        🧑‍🎓
      </div>
      <div
        style={{
          position: "absolute",
          top: 1210,
          left: 0,
          transform: `translateX(${studentX2}px)`,
          fontSize: 80,
          fontFamily: EMOJI_FONT,
          opacity: 0.8,
        }}
      >
        🧑‍🎓
      </div>

      <Caption
        text="Ruangan mana yang kosong?"
        appear={30}
        top={1400}
        fontSize={62}
        color="#FDE8E8"
        maxWidth={820}
      />
    </AbsoluteFill>
  );
};
