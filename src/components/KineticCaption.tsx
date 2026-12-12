import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CAPTIONS, COLORS } from "../config";
import { FONT_DISPLAY } from "../styles/fonts";

export const KineticCaption: React.FC = () => {
  const frame = useCurrentFrame();
  const active = CAPTIONS.find((c) => frame >= c.from && frame <= c.to);
  if (!active) return null;

  const localF = frame - active.from;
  // Scale punch 130% -> 100% in 4 frames
  const scale = interpolate(localF, [0, 4], [1.3, 1.0], { extrapolateRight: "clamp" });
  // Deterministic seeded rotation -3 to +3 deg + quick 3-frame shake
  const seed = active.from * 17 + active.word.length * 31;
  const baseRot = ((seed % 7) - 3);
  const shakeX = localF < 4 ? Math.sin(localF * 2.5) * 8 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 290,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      <div
        style={{
          backgroundColor: COLORS.lime,
          color: COLORS.black,
          border: `4px solid ${COLORS.black}`,
          boxShadow: `8px 8px 0px ${COLORS.black}`,
          padding: "10px 32px",
          fontFamily: FONT_DISPLAY,
          fontSize: 78,
          lineHeight: 0.96,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          transform: `translateX(${shakeX}px) rotate(${baseRot}deg) scale(${scale})`,
        }}
      >
        {active.word}
      </div>
    </div>
  );
};
