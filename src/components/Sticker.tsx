import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";
import { FONT_DISPLAY, FONT_MONO } from "../styles/fonts";
import { Tape } from "./Tape";

interface StickerProps {
  label: string;
  sub?: string;
  bg?: string;
  fg?: string;
  rotate?: number;
  startFrame?: number;
  showTape?: boolean;
  fontSize?: number;
}

export const Sticker: React.FC<StickerProps> = ({
  label,
  sub,
  bg = COLORS.white,
  fg = COLORS.black,
  rotate = -2,
  startFrame = 0,
  showTape = true,
  fontSize = 48,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 12, stiffness: 280, mass: 0.65 },
  });

  if (frame < startFrame) return null;

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: bg,
        color: fg,
        border: `4px solid ${COLORS.black}`,
        boxShadow: `8px 8px 0px ${COLORS.black}`,
        padding: "18px 34px",
        transform: `rotate(${rotate}deg) scale(${0.6 + 0.4 * pop})`,
        opacity: Math.min(1, pop * 1.5),
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      {showTape && (
        <div style={{ position: "absolute", top: -16, left: 20 }}>
          <Tape startFrame={startFrame + 2} angle={-14} />
        </div>
      )}
      <span style={{ fontFamily: FONT_DISPLAY, fontSize, lineHeight: 1, letterSpacing: "0.02em" }}>
        {label}
      </span>
      {sub && (
        <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 20, opacity: 0.9 }}>
          {sub}
        </span>
      )}
    </div>
  );
};
