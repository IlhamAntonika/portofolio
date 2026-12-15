import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";

export const Caption: React.FC<{
  text: string;
  highlight?: string;
  highlightColor?: string;
  appear?: number;
  disappear?: number;
  top?: number;
  fontSize?: number;
  color?: string;
  align?: "left" | "center";
  maxWidth?: number;
}> = ({
  text,
  highlight,
  highlightColor = "#FDE047",
  appear = 0,
  disappear = 999999,
  top = 1320,
  fontSize = 88,
  color = "#FFFFFF",
  align = "center",
  maxWidth = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appear) return null;

  const local = frame - appear;
  const s = spring({
    frame: local,
    fps,
    config: { damping: 13, mass: 0.6, stiffness: 140 },
  });
  const scale = interpolate(s, [0, 1], [0.72, 1]);
  const opacity = interpolate(local, [0, 7], [0, 1], {
    extrapolateRight: "clamp",
  });
  const outOpacity =
    disappear < 999999
      ? interpolate(frame, [disappear, disappear + 8], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const renderText = () => {
    if (!highlight || !text.includes(highlight)) {
      return text;
    }
    const idx = text.indexOf(highlight);
    return (
      <>
        {text.slice(0, idx)}
        <span style={{ color: highlightColor }}>{highlight}</span>
        {text.slice(idx + highlight.length)}
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        width: "100%",
        display: "flex",
        justifyContent: align === "center" ? "center" : "flex-start",
        paddingLeft: align === "center" ? 0 : 90,
        paddingRight: 90,
        boxSizing: "border-box",
        opacity: opacity * outOpacity,
        transform: `scale(${scale})`,
        transformOrigin: align === "center" ? "center top" : "left top",
      }}
    >
      <div
        style={{
          maxWidth,
          fontFamily: theme.fontFamily,
          fontWeight: 900,
          fontSize,
          lineHeight: 1.05,
          letterSpacing: -2,
          color,
          textAlign: align,
          textShadow:
            "0 4px 24px rgba(0,0,0,0.45), 0 2px 4px rgba(0,0,0,0.35)",
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};