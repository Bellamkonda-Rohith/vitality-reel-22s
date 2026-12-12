import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ASSETS, COLORS, SCENES } from "../config";
import { FONT_DISPLAY, FONT_MONO } from "../styles/fonts";
import { BoilingProp } from "../components/BoilingProp";
import { Sticker } from "../components/Sticker";
import { LimeWipe } from "../components/LimeWipe";

export const Sleep: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.round(
    interpolate(frame, [10, 92], [79, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const filledBlocks = Math.round(((pct - 75) / 25) * 12);
  const moonRock = Math.sin(frame * 0.1) * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        justifyContent: "space-between",
        alignItems: "center",
        padding: "140px 56px 400px",
      }}
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            backgroundColor: COLORS.lime,
            color: COLORS.black,
            padding: "8px 20px",
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 28,
          }}
        >
          03 // REPAIR
        </span>
        <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: COLORS.cream }}>
          7-8H DEEP REST
        </span>
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 108, lineHeight: 0.92, color: COLORS.cream, textAlign: "center" }}>
        PROTECT YOUR <span style={{ color: COLORS.lime }}>SLEEP.</span>
      </div>

      <BoilingProp src={ASSETS.moon} size={320} extraRotateDeg={moonRock} />

      {/* Segmented RECOVERY_INDEX Bar */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#161616",
          border: `4px solid ${COLORS.cream}`,
          boxShadow: `8px 8px 0px ${COLORS.red}`,
          padding: "24px 28px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: COLORS.cream }}>
            RECOVERY_INDEX
          </span>
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 54, color: COLORS.lime }}>{pct}%</span>
        </div>

        <div style={{ display: "flex", gap: 8, height: 34 }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                backgroundColor: i < filledBlocks ? COLORS.lime : "#2A2A2A",
                border: `2px solid ${COLORS.cream}`,
              }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <Sticker label="SKIN COLLAGEN REPAIR" bg={COLORS.lime} rotate={-1.5} startFrame={54} fontSize={38} />
        <Sticker label="HAIR FOLLICLE GROWTH" bg={COLORS.red} fg={COLORS.white} rotate={1.5} startFrame={82} fontSize={38} />
      </div>

      <LimeWipe durationFrames={SCENES.sleep.duration} color={COLORS.lime} />
    </AbsoluteFill>
  );
};
