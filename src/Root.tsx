import React from "react";
import { Composition } from "remotion";
import { VitalityReel } from "./VitalityReel";
import { FPS, TOTAL_FRAMES } from "./config";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="VitalityReel"
      component={VitalityReel}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
