import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";

interface BoilingPropProps {
  src: string;
  size?: number;
  scale?: number;
  extraRotateDeg?: number;
}

export const BoilingProp: React.FC<BoilingPropProps> = ({
  src,
  size = 440,
  scale = 1,
  extraRotateDeg = 0,
}) => {
  const frame = useCurrentFrame();
  // 10fps stop-motion jitter (deterministic seeded PRNG, no Math.random)
  const tick = Math.floor(frame / 3);
  const jx = ((tick * 17) % 7) - 3;
  const jy = ((tick * 31) % 7) - 3;
  const jrot = ((tick * 13) % 5) - 2;

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `translate(${jx}px, ${jy}px) rotate(${jrot + extraRotateDeg}deg) scale(${scale})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: "drop-shadow(10px 10px 0px #0B0B0B)",
        }}
      />
    </div>
  );
};
