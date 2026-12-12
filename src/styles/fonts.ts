import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";

const anton = loadAnton("normal", { weights: ["400"], subsets: ["latin"] });
const spaceMono = loadSpaceMono("normal", { weights: ["400", "700"], subsets: ["latin"] });

export const FONT_DISPLAY = anton.fontFamily;
export const FONT_MONO = spaceMono.fontFamily;
