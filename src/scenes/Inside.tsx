import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SCENES } from "../config";
import { FONT_DISPLAY } from "../styles/fonts";
import { Sticker } from "../components/Sticker";
import { LimeWipe } from "../components/LimeWipe";

export const Inside: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titlePop = spring({ frame, fps, config: { damping: 14, stiffness: 280 } });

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
          gap: 36,
          transform: `scale(${0.88 + 0.12 * titlePop})`,
        }}
      >
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 118, lineHeight: 0.95, color: COLORS.black }}>
          BUILT FROM THE{" "}
          <span
            style={{
              backgroundColor: COLORS.lime,
              border: `5px solid ${COLORS.black}`,
              boxShadow: `8px 8px 0px ${COLORS.black}`,
              padding: "4px 24px",
              display: "inline-block",
              transform: "rotate(-2deg)",
            }}
          >
            INSIDE.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}>
          <Sticker label="CLEAN SKIN" bg={COLORS.white} rotate={-2.5} startFrame={12} fontSize={54} />
          <Sticker label="STRONG HAIR" bg={COLORS.lime} rotate={2} startFrame={24} fontSize={54} />
          <Sticker label="FIT BODY" bg={COLORS.red} fg={COLORS.white} rotate={-1.5} startFrame={36} fontSize={54} />
        </div>
      </div>

      <LimeWipe durationFrames={SCENES.inside.duration} />
    </AbsoluteFill>
  );
};
