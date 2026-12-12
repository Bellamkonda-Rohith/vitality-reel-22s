import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ASSETS, COLORS, SCENES } from "../config";
import { FONT_DISPLAY, FONT_MONO } from "../styles/fonts";
import { BoilingProp } from "../components/BoilingProp";
import { Sticker } from "../components/Sticker";
import { LimeWipe } from "../components/LimeWipe";

export const PowerBowl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bowlDrop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 11, stiffness: 240 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.cream,
        justifyContent: "space-between",
        alignItems: "center",
        padding: "140px 56px 400px",
      }}
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            backgroundColor: COLORS.black,
            color: COLORS.lime,
            padding: "8px 20px",
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 28,
          }}
        >
          01 // FUEL
        </span>
        <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: COLORS.black }}>
          DAILY ASSEMBLY
        </span>
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 136, lineHeight: 0.9, color: COLORS.black }}>
        POWER BOWL
      </div>

      <div style={{ transform: `translateY(${(1 - bowlDrop) * -120}px) scale(${0.8 + 0.2 * bowlDrop})` }}>
        <BoilingProp src={ASSETS.bowl} size={460} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
        <Sticker label="FIBER +15g" sub="CLEAN SKIN" bg={COLORS.lime} rotate={-2} startFrame={32} fontSize={44} />
        <Sticker label="PROTEIN +35g" sub="KERATIN" bg={COLORS.red} fg={COLORS.white} rotate={2} startFrame={66} fontSize={44} />
      </div>

      <LimeWipe durationFrames={SCENES.bowl.duration} />
    </AbsoluteFill>
  );
};
