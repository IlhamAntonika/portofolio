import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { Caption } from "../components/Caption";
import { theme, EMOJI_FONT } from "../theme";

const DUR = 270;

const IssueTile: React.FC<{
  emoji: string;
  label: string;
  frame: number;
  fps: number;
  delay: number;
  rotate: number;
  offsetY: number;
}> = ({ emoji, label, frame, fps, delay, rotate, offsetY }) => {
  const s = spring({ frame: frame - delay, fps, config: { damping: 13, mass: 0.7 } });
  const y = interpolate(s, [0, 1], [70, 0]);
  const scale = interpolate(s, [0, 1], [0.7, 1]);
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const wob = Math.sin((frame + delay) / 14) * 3;
  return (
    <div
      style={{
        width: 250,
        height: 300,
        borderRadius: 30,
        background: "linear-gradient(180deg,#FFFFFF,#FEF3C7)",
        boxShadow: "0 26px 60px rgba(0,0,0,0.4)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        opacity,
        transform: `translateY(${y + offsetY}px) rotate(${rotate + wob}deg) scale(${scale})`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -16,
          right: -12,
          width: 58,
          height: 58,
          borderRadius: 29,
          background: "#EF4444",
          color: "#fff",
          fontSize: 36,
          fontWeight: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: theme.fontFamily,
          boxShadow: "0 10px 24px rgba(239,68,68,0.5)",
        }}
      >
        !
      </div>
      <div style={{ fontSize: 96, fontFamily: EMOJI_FONT }}>{emoji}</div>
      <div
        style={{
          fontFamily: theme.fontFamily,
          fontWeight: 900,
          fontSize: 27,
          color: "#7C2D12",
          textAlign: "center",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <GradientBackground
        base="#2A1206"
        dark
        blobs={[
          { color: "#F59E0B", x: 25, y: 30, size: 900, speed: 1.1 },
          { color: "#EF4444", x: 80, y: 55, size: 780, speed: 0.9 },
          { color: "#B45309", x: 50, y: 85, size: 1000, speed: 1 },
        ]}
      />

      <Caption
        text="Fasilitas rusak,"
        highlight="rusak,"
        highlightColor="#FCD34D"
        appear={4}
        disappear={140}
        top={240}
        fontSize={100}
        maxWidth={920}
      />
      <Caption
        text="lapor ke siapa? 🤔"
        highlight="siapa?"
        highlightColor="#FCD34D"
        appear={156}
        top={240}
        fontSize={96}
        maxWidth={920}
      />

      <AbsoluteFill
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          alignContent: "center",
          gap: 26,
          paddingTop: 130,
          paddingLeft: 60,
          paddingRight: 60,
          boxSizing: "border-box",
        }}
      >
        <IssueTile emoji="🌡️" label="AC MATI" frame={frame} fps={fps} delay={8} rotate={-6} offsetY={10} />
        <IssueTile emoji="🪑" label="KURSI PATAH" frame={frame} fps={fps} delay={14} rotate={5} offsetY={-6} />
        <IssueTile emoji="💡" label="LAMPU RUSAK" frame={frame} fps={fps} delay={40} rotate={4} offsetY={-6} />
        <IssueTile emoji="💧" label="KRAN BOCOR" frame={frame} fps={fps} delay={46} rotate={-5} offsetY={10} />
      </AbsoluteFill>

      <Caption
        text="laporannya ribet & lama ⏳"
        appear={120}
        top={1520}
        fontSize={60}
        color="#FDE8C8"
        maxWidth={860}
      />
    </AbsoluteFill>
  );
};
