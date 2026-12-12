export const FPS = 30;
export const BPM = 140;
export const BEAT_FRAMES = (60 / BPM) * FPS; // ~12.857 frames per beat
export const TOTAL_FRAMES = 660; // 22.0 seconds @ 30fps

export const COLORS = {
  cream: "#F3F0E6",
  black: "#0B0B0B",
  lime: "#D9FF00",
  red: "#FF3B30",
  teal: "#0F8B8D",
  white: "#FFFFFF",
} as const;

export const SCENES = {
  hook: { from: 0, duration: 45 }, // 0.0 - 1.5s
  inside: { from: 45, duration: 60 }, // 1.5 - 3.5s
  breaking: { from: 105, duration: 105 }, // 3.5 - 7.0s
  bowl: { from: 210, duration: 120 }, // 7.0 - 11.0s
  flow: { from: 330, duration: 120 }, // 11.0 - 15.0s
  sleep: { from: 450, duration: 120 }, // 15.0 - 19.0s
  outro: { from: 570, duration: 90 }, // 19.0 - 22.0s
} as const;

// Swap in your own 3D Blender renders or custom PNGs in /public/assets/
export const ASSETS = {
  jar: "assets/blender_jar.png",
  battery: "assets/blender_battery.png",
  bowl: "assets/blender_bowl.png",
  heart: "assets/blender_heart.png",
  moon: "assets/blender_moon.png",
} as const;

// Edit SFX timings & file paths here (/public/audio/)
export const SFX_CUES: Array<{ frame: number; file: string; volume: number }> = [
  { frame: 0, file: "audio/boom.mp3", volume: 0.35 },
  { frame: 10, file: "audio/scratch.mp3", volume: 0.25 },
  { frame: 43, file: "audio/whoosh.mp3", volume: 0.24 },
  { frame: 60, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 72, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 84, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 103, file: "audio/whoosh.mp3", volume: 0.24 },
  { frame: 135, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 155, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 208, file: "audio/whoosh.mp3", volume: 0.25 },
  { frame: 245, file: "audio/pop.mp3", volume: 0.26 },
  { frame: 280, file: "audio/pop.mp3", volume: 0.26 },
  { frame: 328, file: "audio/whoosh.mp3", volume: 0.25 },
  { frame: 360, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 390, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 420, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 448, file: "audio/boom.mp3", volume: 0.3 },
  { frame: 510, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 540, file: "audio/pop.mp3", volume: 0.25 },
  { frame: 568, file: "audio/whoosh.mp3", volume: 0.28 },
  { frame: 585, file: "audio/boom.mp3", volume: 0.32 },
];

export interface CaptionWord {
  word: string;
  from: number;
  to: number;
}

// 1-2 word kinetic captions, minimum 15 frames on screen where paced
export const CAPTIONS: CaptionWord[] = [
  { word: "STOP", from: 2, to: 18 },
  { word: "BUYING", from: 10, to: 26 },
  { word: "EXPENSIVE", from: 18, to: 34 },
  { word: "CREAMS.", from: 28, to: 44 },
  { word: "BUILT", from: 46, to: 62 },
  { word: "FROM THE", from: 60, to: 76 },
  { word: "INSIDE.", from: 74, to: 96 },
  { word: "WHAT'S", from: 106, to: 122 },
  { word: "BREAKING?", from: 120, to: 142 },
  { word: "SUGAR", from: 140, to: 156 },
  { word: "SPIKES.", from: 154, to: 170 },
  { word: "SITTING", from: 170, to: 186 },
  { word: "ALL DAY.", from: 186, to: 206 },
  { word: "POWER", from: 212, to: 228 },
  { word: "BOWL.", from: 228, to: 246 },
  { word: "+15g", from: 248, to: 264 },
  { word: "FIBER.", from: 264, to: 282 },
  { word: "+35g", from: 284, to: 300 },
  { word: "PROTEIN.", from: 300, to: 324 },
  { word: "BLOOD", from: 332, to: 348 },
  { word: "FLOW.", from: 348, to: 366 },
  { word: "LIFT", from: 366, to: 384 },
  { word: "WEIGHTS.", from: 384, to: 402 },
  { word: "WALK", from: 402, to: 420 },
  { word: "DAILY.", from: 420, to: 444 },
  { word: "PROTECT", from: 452, to: 472 },
  { word: "YOUR", from: 472, to: 490 },
  { word: "SLEEP.", from: 490, to: 520 },
  { word: "100%", from: 522, to: 542 },
  { word: "REPAIR.", from: 542, to: 566 },
  { word: "YOUR TURN", from: 572, to: 596 },
  { word: "TO", from: 596, to: 614 },
  { word: "REBUILD.", from: 614, to: 654 },
];

export const COPY = {
  marquee: "NO CREAM NEEDED • BUILT FROM THE INSIDE • ",
  breakingTicker: "BREAKOUTS • HAIR THINNING • ENERGY CRASH",
};
