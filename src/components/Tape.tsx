import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

interface TapeProps {
  startFrame?: number;
  angle?: number;
  width?: number;
}

export const Tape: React.FC<TapeProps> = ({ startFrame = 0, angle = -16, width = 88 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 300 },
  });

  return (
    <div
      style={{
        width,
        height: 26,
        backgroundColor: "rgba(229, 222, 201, 0.9)",
        borderLeft: "2px dashed rgba(11,11,11,0.3)",
        borderRight: "2px dashed rgba(11,11,11,0.3)",
        boxShadow: "0 2px 6px rgba(11,11,11,0.2)",
        transform: `rotate(${angle}deg) scale(${1.3 - 0.3 * s})`,
        opacity: s,
        pointerEvents: "none",
      }}
    />
  );
};
