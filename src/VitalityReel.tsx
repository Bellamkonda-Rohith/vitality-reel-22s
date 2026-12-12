import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SCENES, SFX_CUES } from "./config";
import { Hook } from "./scenes/Hook";
import { Inside } from "./scenes/Inside";
import { Breaking } from "./scenes/Breaking";
import { PowerBowl } from "./scenes/PowerBowl";
import { BloodFlow } from "./scenes/BloodFlow";
import { Sleep } from "./scenes/Sleep";
import { Outro } from "./scenes/Outro";
import { GlitchWrapper } from "./components/GlitchWrapper";
import { Marquee } from "./components/Marquee";
import { KineticCaption } from "./components/KineticCaption";
import { GrainOverlay } from "./components/GrainOverlay";

export const VitalityReel: React.FC = () => {
  return (
    <AbsoluteFill>
      <GlitchWrapper
        glitchFrames={[43, 103, 208, 328, 448, 568]}
        invertFrames={[28, 329]}
        whipFrames={[102, 327]}
      >
        <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration}>
          <Hook />
        </Sequence>
        <Sequence from={SCENES.inside.from} durationInFrames={SCENES.inside.duration}>
          <Inside />
        </Sequence>
        <Sequence from={SCENES.breaking.from} durationInFrames={SCENES.breaking.duration}>
          <Breaking />
        </Sequence>
        <Sequence from={SCENES.bowl.from} durationInFrames={SCENES.bowl.duration}>
          <PowerBowl />
        </Sequence>
        <Sequence from={SCENES.flow.from} durationInFrames={SCENES.flow.duration}>
          <BloodFlow />
        </Sequence>
        <Sequence from={SCENES.sleep.from} durationInFrames={SCENES.sleep.duration}>
          <Sleep />
        </Sequence>
        <Sequence from={SCENES.outro.from} durationInFrames={SCENES.outro.duration}>
          <Outro />
        </Sequence>
      </GlitchWrapper>

      {/* Scrolling Marquee Ticker during Middle Pillars */}
      <Sequence from={SCENES.inside.from} durationInFrames={SCENES.sleep.from - SCENES.inside.from}>
        <Marquee position="top" />
      </Sequence>

      <KineticCaption />
      <GrainOverlay />

      {/* 140 BPM Music Bed (/public/audio/beat.mp3) */}
      <Audio src={staticFile("audio/beat.mp3")} volume={0.35} />

      {/* Config-driven SFX Cues */}
      {SFX_CUES.map((cue, idx) => (
        <Sequence key={`${cue.file}-${idx}`} from={cue.frame} durationInFrames={24}>
          <Audio src={staticFile(cue.file)} volume={cue.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
