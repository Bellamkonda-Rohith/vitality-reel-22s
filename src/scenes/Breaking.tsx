import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ASSETS, COLORS, COPY, SCENES } from "../config";
import { FONT_DISPLAY, FONT_MONO } from "../styles/fonts";
import { BoilingProp } from "../components/BoilingProp";
import { Sticker } from "../components/Sticker";
import { LimeWipe } from "../components/LimeWipe";

export const Breaking: React.FC = () => {
  const frame = useCurrentFrame();
  const strikeDraw = interpolate(frame, [6, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Typewriter ticker bar
  const typedLen = Math.floor(
    interpolate(frame, [52, 94], [0, COPY.breakingTicker.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.cream,
        justifyContent: "space-between",
        alignItems: "center",
        padding: "140px 56px 400px",
      }}
    >
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 108, lineHeight: 0.94, color: COLORS.black, textAlign: "center" }}>
        WHAT&apos;S{" "}
        <span style={{ position: "relative", color: COLORS.red, display: "inline-block" }}>
          BREAKING?
          <svg
            width="440"
            height="40"
            viewBox="0 0 440 40"
            style={{ position: "absolute", left: -10, top: 44, overflow: "visible" }}
          >
            <path
              d="M 0 22 Q 140 6, 260 20 T 440 16"
              fill="none"
              stroke={COLORS.black}
              strokeWidth="12"
              strokeDasharray="500"
              strokeDashoffset={500 * (1 - strikeDraw)}
            />
          </svg>
        </span>
      </div>

      <BoilingProp src={ASSETS.battery} size={360} />

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
        <Sticker label="SUGAR SPIKES" bg={COLORS.red} fg={COLORS.white} rotate={-2} startFrame={28} fontSize={42} />
        <Sticker label="SITTING ALL DAY" bg={COLORS.red} fg={COLORS.white} rotate={2} startFrame={44} fontSize={42} />
      </div>

      <div
        style={{
          width: "100%",
          backgroundColor: COLORS.black,
          color: COLORS.lime,
          border: `4px solid ${COLORS.black}`,
          padding: "16px 22px",
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 26,
          textAlign: "center",
        }}
      >
        {COPY.breakingTicker.slice(0, typedLen)}
        {frame % 10 < 5 ? "_" : ""}
      </div>

      <LimeWipe durationFrames={SCENES.breaking.duration} color={COLORS.red} />
    </AbsoluteFill>
  );
};
