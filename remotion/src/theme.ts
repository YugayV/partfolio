import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

// Грузим только нужные веса и наборы символов — иначе сотни сетевых запросов на рендер
const { fontFamily: spaceGrotesk } = loadSpaceGrotesk("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "700"],
  subsets: ["cyrillic", "latin"],
});
const { fontFamily: jetBrainsMono } = loadJetBrainsMono("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

// Палитра совпадает с :root в index.html
export const theme = {
  bg: "#0a0a12",
  bgSoft: "#12121e",
  card: "#161625",
  cardBorder: "#26263a",
  text: "#f2f2f7",
  textDim: "#9797ad",
  accent1: "#ff5ec4",
  accent2: "#7c5cff",
  accent3: "#3ddcff",
  accent4: "#ffb84d",
  gradient: "linear-gradient(120deg, #7c5cff, #ff5ec4 55%, #ffb84d)",
  fontDisplay: spaceGrotesk,
  fontBody: inter,
  fontMono: jetBrainsMono,
} as const;
