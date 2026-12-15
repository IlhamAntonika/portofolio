import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

type Blob = {
  color: string;
  x: number;
  y: number;
  size: number;
  speed?: number;
};

export const GradientBackground: React.FC<{
  base: string;
  blobs: Blob[];
  dark?: boolean;
}> = ({ base, blobs, dark }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: base, overflow: "hidden" }}>
      {blobs.map((b, i) => {
        const speed = b.speed ?? 1;
        const dx = Math.sin((frame / 50) * speed + i * 1.7) * 65;
        const dy = Math.cos((frame / 60) * speed + i * 2.3) * 75;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: b.size,
              height: b.size,
              marginLeft: -b.size / 2,
              marginTop: -b.size / 2,
              borderRadius: "50%",
              background: `radial-gradient(circle at 50% 50%, ${b.color} 0%, ${b.color}00 70%)`,
              transform: `translate(${dx}px, ${dy}px)`,
              filter: "blur(28px)",
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background: dark
            ? "radial-gradient(ellipse at 50% 38%, transparent 32%, rgba(0,0,0,0.6) 100%)"
            : "radial-gradient(ellipse at 50% 40%, transparent 42%, rgba(15,23,42,0.16) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};