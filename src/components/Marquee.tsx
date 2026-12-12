import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, COPY } from "../config";
import { FONT_MONO } from "../styles/fonts";

interface MarqueeProps {
  position?: "top" | "bottom";
}

export const Marquee: React.FC<MarqueeProps> = ({ position = "top" }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame % 120, [0, 120], [0, -760]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        [position]: 86,
        backgroundColor: COLORS.black,
        color: COLORS.lime,
        borderTop: `3px solid ${COLORS.black}`,
        borderBottom: `3px solid ${COLORS.black}`,
        padding: "10px 0",
        overflow: "hidden",
        whiteSpace: "nowrap",
        zIndex: 65,
      }}
    >
      <div
        style={{
          display: "inline-block",
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: "0.08em",
          transform: `translateX(${x}px)`,
        }}
      >
        {COPY.marquee.repeat(6)}
      </div>
    </div>
  );
};
