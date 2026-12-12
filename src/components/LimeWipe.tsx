import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../config";

interface LimeWipeProps {
  durationFrames: number;
  color?: string;
}

export const LimeWipe: React.FC<LimeWipeProps> = ({ durationFrames, color = COLORS.lime }) => {
  const frame = useCurrentFrame();
  const start = durationFrames - 10;
  if (frame < start) return null;

  const prog = interpolate(frame, [start, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x = interpolate(prog, [0, 1], [1200, -450]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 75, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: -80,
          bottom: -80,
          left: x,
          width: 480,
          backgroundColor: color,
          borderLeft: `8px solid ${COLORS.black}`,
          borderRight: `8px solid ${COLORS.black}`,
          transform: "skewX(-12deg)",
          boxShadow: `-18px 0 0 ${COLORS.red}`,
        }}
      />
    </AbsoluteFill>
  );
};
