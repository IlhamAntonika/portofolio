import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { Caption } from "../components/Caption";
import { Logo } from "../components/Logo";
import { theme, EMOJI_FONT } from "../theme";

const FeaturePill: React.FC<{
  emoji: string;
  title: string;
  sub: string;
  frame: number;
  fps: number;
  delay: number;
  from: number;
}> = ({ emoji, title, sub, frame, fps, delay, from }) => {
  const s = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.7, stiffness: 110 } });
  const x = interpolate(s, [0, 1], [from, 0]);
  const opacity = interpolate(s, [0, 1], [0, 1]);
  return (
    <div
      style={{
        width: 780,
        display: "flex",
        alignItems: "center",
        gap: 24,
        background: "#FFFFFF",
        borderRadius: 30,
        padding: "30px 34px",
        boxShadow: "0 26px 60px rgba(49,46,129,0.22)",
        border: "1px solid #EEF2F7",
        opacity,
        transform: `translateX(${x}px)`,
      }}
    >
      <div
        style={{
          width: 108,
          height: 108,
          borderRadius: 28,
          background: "linear-gradient(135deg,#E0E7FF,#BAE6FD)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 56,
          fontFamily: EMOJI_FONT,
          flexShrink: 0,
        }}
      >
        {emoji}
      </div>
      <div>
        <div style={{ fontFamily: theme.fontFamily, fontWeight: 900, fontSize: 46, color: theme.colors.ink, letterSpacing: -1 }}>
          {title}
        </div>
        <div style={{ fontFamily: theme.fontFamily, fontWeight: 600, fontSize: 28, color: theme.colors.muted, marginTop: 6 }}>
          {sub}
        </div>
      </div>
    </div>
  );
};

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 4, fps, config: { damping: 14, mass: 0.9, stiffness: 90 } });
  const logoScale = interpolate(enter, [0, 1], [0.7, 1]);
  const logoOpacity = interpolate(enter, [0, 1], [0, 1]);
  const ring = 1 + Math.sin(frame / 11) * 0.03;

  return (
    <AbsoluteFill>
      <GradientBackground
        base="#EEF2FF"
        blobs={[
          { color: "#C7D2FE", x: 22, y: 22, size: 1000, speed: 1.1 },
          { color: "#BAE6FD", x: 82, y: 48, size: 900, speed: 0.9 },
          { color: "#818CF8", x: 50, y: 86, size: 1100, speed: 1 },
        ]}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 560,
          width: 760,
          height: 760,
          marginLeft: -380,
          marginTop: -380,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(79,70,229,0.25) 0%, rgba(79,70,229,0) 70%)",
        }}
      />

      <Caption
        text="Kenalan: KampusCare 👋"
        highlight="KampusCare"
        highlightColor={theme.colors.indigo}
        appear={6}
        top={230}
        fontSize={82}
        color={theme.colors.ink}
        maxWidth={960}
      />
      <Caption
        text="Satu aplikasi, dua solusi"
        appear={26}
        top={370}
        fontSize={56}
        color={theme.colors.muted}
        maxWidth={900}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 560,
          marginLeft: -170,
          opacity: logoOpacity,
          transform: `scale(${logoScale * ring})`,
        }}
      >
        <Logo size={170} showWordmark={false} />
      </div>

      <AbsoluteFill
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: 30,
          paddingTop: 820,
        }}
      >
        <FeaturePill emoji="📍" title="Cek Ruangan" sub="Status kelas real-time" frame={frame} fps={fps} delay={70} from={-160} />
        <FeaturePill emoji="🛠️" title="Lapor 1 Tap" sub="Laporkan fasilitas rusak" frame={frame} fps={fps} delay={88} from={160} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
