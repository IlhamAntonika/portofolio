import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { BenefitCard } from "../components/BenefitCard";
import { Logo } from "../components/Logo";
import { theme } from "../theme";

const SWITCH = 360;

const Particle: React.FC<{ i: number; frame: number }> = ({ i, frame }) => {
  const seed = i * 97;
  const x = (seed * 37) % 1080;
  const baseY = 700 + ((seed * 53) % 1100);
  const rise = (frame * (0.6 + (i % 5) * 0.25)) % 1400;
  const y = baseY - rise;
  const size = 8 + (i % 4) * 6;
  const opacity = 0.15 + (i % 3) * 0.1;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: size,
        background: i % 2 === 0 ? "#A5B4FC" : "#7DD3FC",
        opacity,
      }}
    />
  );
};

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const benefitsOpacity = interpolate(frame, [SWITCH, SWITCH + 24], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaOpacity = interpolate(frame, [SWITCH, SWITCH + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const localCta = frame - SWITCH;
  const s = spring({ frame: localCta - 4, fps, config: { damping: 13, mass: 0.8, stiffness: 110 } });
  const scale = interpolate(s, [0, 1], [0.7, 1]);
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const ring = 1 + Math.sin(frame / 10) * 0.04;

  const line1 = spring({ frame: localCta - 20, fps, config: { damping: 14, mass: 0.6 } });
  const line2 = spring({ frame: localCta - 34, fps, config: { damping: 14, mass: 0.6 } });
  const cta = spring({ frame: localCta - 46, fps, config: { damping: 14, mass: 0.6 } });

  return (
    <AbsoluteFill>
      <GradientBackground
        base="#1E1B4B"
        dark
        blobs={[
          { color: "#4F46E5", x: 25, y: 30, size: 1100, speed: 1.1 },
          { color: "#0EA5E9", x: 82, y: 60, size: 900, speed: 0.9 },
          { color: "#7C3AED", x: 50, y: 88, size: 1100, speed: 1 },
        ]}
      />

      {Array.from({ length: 14 }).map((_, i) => (
        <Particle key={i} i={i} frame={frame} />
      ))}

      {/* benefits phase */}
      <AbsoluteFill style={{ opacity: benefitsOpacity }}>
        <div
          style={{
            position: "absolute",
            top: 230,
            width: "100%",
            textAlign: "center",
            fontFamily: theme.fontFamily,
            fontWeight: 900,
            fontSize: 82,
            letterSpacing: -2,
            color: "#FFFFFF",
            padding: "0 60px",
            boxSizing: "border-box",
          }}
        >
          Kenapa <span style={{ color: "#7DD3FC" }}>KampusCare</span>? ⭐
        </div>
        <AbsoluteFill
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 34,
            paddingTop: 520,
          }}
        >
          <BenefitCard emoji="⏱️" title="Hemat Waktu" sub="Tidak perlu keliling cari ruangan" delay={40} from={-160} />
          <BenefitCard emoji="😌" title="Kampus Nyaman" sub="Fasilitas rusak cepat ditangani" delay={100} from={160} />
          <BenefitCard emoji="🔎" title="Transparan" sub="Pantau status laporanmu kapan saja" delay={160} from={-160} />
        </AbsoluteFill>
      </AbsoluteFill>

      {/* CTA phase */}
      <AbsoluteFill style={{ opacity: ctaOpacity }}>
        <AbsoluteFill
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            paddingBottom: 60,
          }}
        >
          <div
            style={{
              transform: `scale(${scale * ring})`,
              opacity,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 44,
            }}
          >
            <div
              style={{
                position: "absolute",
                width: 560,
                height: 560,
                marginTop: -140,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(129,140,248,0.35) 0%, rgba(129,140,248,0) 65%)",
                zIndex: 0,
              }}
            />
            <div style={{ zIndex: 1 }}>
              <Logo size={170} wordmarkColor="#FFFFFF" />
            </div>
          </div>

          <div
            style={{
              fontFamily: theme.fontFamily,
              fontWeight: 900,
              fontSize: 74,
              color: "#FFFFFF",
              textAlign: "center",
              letterSpacing: -1.5,
              opacity: interpolate(line1, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(line1, [0, 1], [40, 0])}px)`,
              lineHeight: 1.1,
            }}
          >
            Cek ruangan. Lapor fasilitas.
          </div>

          <div
            style={{
              fontFamily: theme.fontFamily,
              fontWeight: 800,
              fontSize: 60,
              color: "#7DD3FC",
              opacity: interpolate(line2, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(line2, [0, 1], [30, 0])}px)`,
            }}
          >
            Satu aplikasi.
          </div>

          <div
            style={{
              marginTop: 18,
              padding: "30px 56px",
              borderRadius: 999,
              background: "linear-gradient(135deg,#4F46E5,#0EA5E9)",
              color: "#FFFFFF",
              fontFamily: theme.fontFamily,
              fontWeight: 900,
              fontSize: 40,
              boxShadow: "0 24px 60px rgba(79,70,229,0.6)",
              opacity: interpolate(cta, [0, 1], [0, 1]),
              transform: `scale(${interpolate(cta, [0, 1], [0.8, 1])})`,
            }}
          >
            🚀 Unduh KampusCare
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          bottom: 70,
          width: "100%",
          textAlign: "center",
          fontFamily: theme.fontFamily,
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: 3,
          color: "rgba(199,210,254,0.75)",
          textTransform: "uppercase",
          opacity: ctaOpacity,
        }}
      >
        Proyek Kelompok 2 · Teknik Informatika
      </div>
    </AbsoluteFill>
  );
};
