import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";
import { FONT_DISPLAY } from "../styles/fonts";
import { Tape } from "../components/Tape";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 280 } });
  const arrowBounce = Math.abs(Math.sin(frame * 0.25)) * 14;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.cream,
        justifyContent: "center",
        alignItems: "center",
        padding: "160px 64px 400px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 42,
          transform: `scale(${0.86 + 0.14 * pop})`,
        }}
      >
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 124, lineHeight: 0.92, color: COLORS.black }}>
          YOUR TURN TO{" "}
          <span
            style={{
              backgroundColor: COLORS.lime,
              border: `5px solid ${COLORS.black}`,
              boxShadow: `8px 8px 0px ${COLORS.black}`,
              padding: "4px 24px",
              display: "inline-block",
              transform: "rotate(1.5deg)",
            }}
          >
            REBUILD.
          </span>
        </div>

        <div
          style={{
            position: "relative",
            backgroundColor: COLORS.red,
            color: COLORS.white,
            border: `5px solid ${COLORS.black}`,
            boxShadow: `10px 10px 0px ${COLORS.black}`,
            padding: "26px 48px",
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            letterSpacing: "0.02em",
            display: "flex",
            alignItems: "center",
            gap: 20,
            transform: "rotate(-1.5deg)",
          }}
        >
          <div style={{ position: "absolute", top: -16, right: 30 }}>
            <Tape startFrame={6} angle={14} />
          </div>
          <span>SAVE THIS BLUEPRINT</span>
          <span style={{ display: "inline-block", transform: `translate(${arrowBounce}px, ${-arrowBounce * 0.6}px)` }}>
            ↗
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
