import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ASSETS, BEAT_FRAMES, COLORS, SCENES } from "../config";
import { FONT_DISPLAY, FONT_MONO } from "../styles/fonts";
import { BoilingProp } from "../components/BoilingProp";
import { LimeWipe } from "../components/LimeWipe";

export const BloodFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 140 bpm heart pulse (one beat every ~12.86 frames)
  const beatPhase = (frame % BEAT_FRAMES) / BEAT_FRAMES;
  const beatPulse = beatPhase < 0.25 ? 1 + Math.sin((beatPhase / 0.25) * Math.PI) * 0.14 : 1;

  const cards = [
    { label: "3x/wk Resistance", activeBg: COLORS.red, activeFg: COLORS.white, start: 26 },
    { label: "30m Brisk Walk", activeBg: COLORS.lime, activeFg: COLORS.black, start: 56 },
    { label: "Post-Sweat Rinse", activeBg: COLORS.white, activeFg: COLORS.black, start: 86 },
  ];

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
          02 // FLOW
        </span>
        <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: COLORS.red }}>
          140 BPM PULSE
        </span>
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 102, lineHeight: 0.94, color: COLORS.black, textAlign: "center" }}>
        PILLAR 02 · <span style={{ color: COLORS.red }}>BLOOD FLOW</span>
      </div>

      <BoilingProp src={ASSETS.heart} size={360} scale={beatPulse} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%" }}>
        {cards.map((c) => {
          const pop = spring({
            frame: Math.max(0, frame - c.start),
            fps,
            config: { damping: 12, stiffness: 280 },
          });
          const isActive = frame >= c.start;
          return (
            <div
              key={c.label}
              style={{
                backgroundColor: isActive ? c.activeBg : COLORS.white,
                color: isActive ? c.activeFg : COLORS.black,
                border: `4px solid ${COLORS.black}`,
                boxShadow: `7px 7px 0px ${COLORS.black}`,
                padding: "20px 28px",
                fontFamily: FONT_DISPLAY,
                fontSize: 44,
                letterSpacing: "0.02em",
                transform: `translateX(${(1 - pop) * 120}px)`,
                opacity: 0.35 + 0.65 * pop,
              }}
            >
              {c.label}
            </div>
          );
        })}
      </div>

      <LimeWipe durationFrames={SCENES.flow.duration} color={COLORS.black} />
    </AbsoluteFill>
  );
};
