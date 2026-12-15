import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { Caption } from "../components/Caption";
import { PhoneMockup } from "../components/PhoneMockup";
import { StatusScreen } from "../components/StatusScreen";
import { theme, EMOJI_FONT } from "../theme";

const FloatingIcon: React.FC<{ emoji: string; x: number; y: number; size: number; delay: number; frame: number }> = ({
  emoji,
  x,
  y,
  size,
  delay,
  frame,
}) => {
  const bob = Math.sin((frame + delay) / 16) * 14;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: "rgba(255,255,255,0.9)",
        boxShadow: "0 16px 40px rgba(79,70,229,0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.52,
        fontFamily: EMOJI_FONT,
        transform: `translateY(${bob}px)`,
      }}
    >
      {emoji}
    </div>
  );
};

export const StatusDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 4, fps, config: { damping: 16, mass: 0.9, stiffness: 90 } });
  const phoneY = interpolate(enter, [0, 1], [320, 0]);
  const phoneScale = interpolate(enter, [0, 1], [0.82, 1]);
  const phoneOpacity = interpolate(enter, [0, 1], [0, 1]);

  return (
    <AbsoluteFill>
      <GradientBackground
        base="#EEF2FF"
        blobs={[
          { color: "#C7D2FE", x: 22, y: 24, size: 1000, speed: 1.1 },
          { color: "#BAE6FD", x: 82, y: 50, size: 900, speed: 0.9 },
          { color: "#818CF8", x: 50, y: 88, size: 1100, speed: 1 },
        ]}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 900,
          width: 760,
          height: 760,
          marginLeft: -380,
          marginTop: -380,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(79,70,229,0.28) 0%, rgba(79,70,229,0) 70%)",
        }}
      />

      <Caption
        text="Cek ruangan real-time 📡"
        highlight="real-time"
        highlightColor={theme.colors.indigo}
        appear={10}
        disappear={170}
        top={165}
        fontSize={70}
        color={theme.colors.ink}
        maxWidth={960}
      />
      <Caption
        text="Status berubah otomatis ✅"
        highlight="otomatis"
        highlightColor={theme.colors.sky}
        appear={180}
        disappear={320}
        top={165}
        fontSize={68}
        color={theme.colors.ink}
        maxWidth={960}
      />
      <Caption
        text="Tinggal lihat, langsung tahu 👀"
        highlight="langsung tahu"
        highlightColor={theme.colors.indigo}
        appear={330}
        top={165}
        fontSize={68}
        color={theme.colors.ink}
        maxWidth={960}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 410,
          marginLeft: -310,
          opacity: phoneOpacity,
          transform: `translateY(${phoneY}px) scale(${phoneScale})`,
        }}
      >
        <PhoneMockup width={620} style={{ boxShadow: "0 60px 130px rgba(49,46,129,0.45)" }}>
          <StatusScreen changeAt={150} />
        </PhoneMockup>
      </div>

      <FloatingIcon emoji="📍" x={70} y={740} size={112} delay={0} frame={frame} />
      <FloatingIcon emoji="🟢" x={900} y={900} size={112} delay={10} frame={frame} />
      <FloatingIcon emoji="🔔" x={120} y={1200} size={104} delay={20} frame={frame} />
    </AbsoluteFill>
  );
};
