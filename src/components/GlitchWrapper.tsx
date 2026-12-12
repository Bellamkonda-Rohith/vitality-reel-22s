import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

interface GlitchWrapperProps {
  glitchFrames?: number[];
  invertFrames?: number[];
  whipFrames?: number[];
  children: React.ReactNode;
}

export const GlitchWrapper: React.FC<GlitchWrapperProps> = ({
  glitchFrames = [],
  invertFrames = [],
  whipFrames = [],
  children,
}) => {
  const frame = useCurrentFrame();

  const isGlitch = glitchFrames.some((gf) => frame >= gf && frame < gf + 3);
  const isInvert = invertFrames.some((iv) => frame >= iv && frame < iv + 2);
  const isWhip = whipFrames.some((wf) => frame >= wf && frame < wf + 6);

  const offset = isGlitch ? ((frame % 2 === 0 ? 1 : -1) * 10) : 0;

  return (
    <AbsoluteFill
      style={{
        filter: [
          isInvert ? "invert(1)" : "",
          isWhip ? "blur(6px)" : "",
        ]
          .filter(Boolean)
          .join(" ") || undefined,
        transform: isGlitch ? `translateX(${offset}px)` : undefined,
      }}
    >
      {children}
      {isGlitch && (
        <AbsoluteFill
          style={{
            backgroundColor: frame % 2 === 0 ? "rgba(255,59,48,0.18)" : "rgba(217,255,0,0.18)",
            mixBlendMode: "difference",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
