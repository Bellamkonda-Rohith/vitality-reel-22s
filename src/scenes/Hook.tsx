import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ASSETS, COLORS, SCENES } from "../config";
import { FONT_DISPLAY, FONT_MONO } from "../styles/fonts";
import { BoilingProp } from "../components/BoilingProp";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Black -> 3-frame red slam -> cream
  const bg =
    frame < 3 ? COLORS.black : frame < 6 ? COLORS.red : COLORS.cream;

  const stopPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 12, stiffness: 320 } });
  const creamsPop = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 11, stiffness: 300 } });
  const zoomOut = interpolate(frame, [SCENES.hook.duration - 8, SCENES.hook.duration], [1, 3.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shakeX = frame >= 12 && frame < 20 ? Math.sin(frame * 3) * 14 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        justifyContent: "center",
        alignItems: "center",
        padding: "140px 60px 420px",
        transform: `translateX(${shakeX}px) scale(${zoomOut})`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 18 }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: "0.12em",
            color: COLORS.black,
            backgroundColor: COLORS.lime,
            border: `3px solid ${COLORS.black}`,
            padding: "6px 20px",
            transform: `scale(${stopPop})`,
          }}
        >
          STOP BUYING
        </div>

        {/* Risograph Misprint Ghost Offset Headline */}
        <div style={{ position: "relative", transform: `scale(${0.7 + 0.3 * creamsPop})` }}>
          <div
            style={{
              position: "absolute",
              left: -8,
              top: 6,
              fontFamily: FONT_DISPLAY,
              fontSize: 138,
              lineHeight: 0.9,
              color: COLORS.red,
            }}
          >
            EXPENSIVE CREAMS
          </div>
          <div
            style={{
              position: "absolute",
              left: 8,
              top: -6,
              fontFamily: FONT_DISPLAY,
              fontSize: 138,
              lineHeight: 0.9,
              color: COLORS.lime,
            }}
          >
            EXPENSIVE CREAMS
          </div>
          <div
            style={{
              position: "relative",
              fontFamily: FONT_DISPLAY,
              fontSize: 138,
              lineHeight: 0.9,
              color: COLORS.black,
            }}
          >
            EXPENSIVE CREAMS
          </div>
        </div>

        <BoilingProp src={ASSETS.jar} size={420} scale={0.9 + 0.1 * creamsPop} />
      </div>
    </AbsoluteFill>
  );
};
