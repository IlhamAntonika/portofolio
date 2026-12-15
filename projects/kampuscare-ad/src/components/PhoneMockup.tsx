import React from "react";

export const PhoneMockup: React.FC<{
  children: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}> = ({ children, width = 720, style }) => {
  const height = width * 2.02;
  const bezel = width * 0.028;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: width * 0.13,
        background: "#0b0f1a",
        padding: bezel,
        position: "relative",
        boxShadow:
          "0 50px 120px rgba(30,41,59,0.45), inset 0 0 0 2px rgba(255,255,255,0.08)",
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: width * 0.105,
          overflow: "hidden",
          background: "#F8FAFC",
          position: "relative",
        }}
      >
        {children}
      </div>
    </div>
  );
};