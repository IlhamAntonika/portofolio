import React from "react";
import { Img, staticFile } from "remotion";
import { theme } from "../theme";

export const Logo: React.FC<{
  size?: number;
  showWordmark?: boolean;
  wordmarkColor?: string;
  tile?: boolean;
}> = ({ size = 120, showWordmark = true, wordmarkColor = "#FFFFFF", tile = true }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: size * 0.28,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.28,
          overflow: "hidden",
          backgroundColor: tile ? "#FFFFFF" : "transparent",
          boxShadow: tile ? "0 18px 40px rgba(15,23,42,0.28)" : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img
          src={staticFile("icon.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      {showWordmark ? (
        <div
          style={{
            fontFamily: theme.fontFamily,
            fontWeight: 900,
            fontSize: size * 0.62,
            letterSpacing: -1.5,
            color: wordmarkColor,
            lineHeight: 1,
          }}
        >
          KampusCare
        </div>
      ) : null}
    </div>
  );
};