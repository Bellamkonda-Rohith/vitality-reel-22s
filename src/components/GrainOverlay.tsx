import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../config";

export const GrainOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const filterId = useId();

  // 10fps stop-motion boil for grain
  const tick = Math.floor(frame / 3);
  const gx = ((tick * 29) % 80) - 40;
  const gy = ((tick * 41) % 80) - 40;

  return (
    <>
      {/* Halftone Dot Pattern */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${COLORS.black} 1.2px, transparent 1.2px)`,
          backgroundSize: "18px 18px",
          opacity: 0.06,
          pointerEvents: "none",
          zIndex: 70,
        }}
      />

      {/* Brand Color Swatch Strip (Bottom-Left) */}
      <div
        style={{
          position: "absolute",
          left: 36,
          bottom: 44,
          display: "flex",
          flexDirection: "column",
          border: `3px solid ${COLORS.black}`,
          zIndex: 75,
          pointerEvents: "none",
        }}
      >
        {[COLORS.teal, COLORS.lime, COLORS.cream, COLORS.red, COLORS.black].map((c) => (
          <div key={c} style={{ width: 22, height: 28, backgroundColor: c }} />
        ))}
      </div>

      {/* 15% Opacity Animated Film Grain */}
      <AbsoluteFill
        style={{
          opacity: 0.15,
          mixBlendMode: "multiply",
          transform: `translate(${gx}px, ${gy}px) scale(1.2)`,
          pointerEvents: "none",
          zIndex: 90,
        }}
      >
        <svg width="100%" height="100%">
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.88" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${filterId})`} />
        </svg>
      </AbsoluteFill>
    </>
  );
};
