// One place to tune every animation on the site. Times are in seconds.

/** Overall speed. 1 = normal, 2 = twice as fast, 0.5 = half speed. */
const speed = 1;
const t = (seconds: number) => seconds / speed;

/** Shared easing curve: quick start, soft landing. */
export const easeOut = [0.22, 1, 0.36, 1] as const;

export const duration = {
  quick: t(0.25), // hover underline, small fades
  nav: t(0.3), // navbar hide/show and shrink, menu, FAQ
  base: t(0.5), // navbar entrance, words, table rows
  reveal: t(0.7), // sections fading up on scroll
  count: t(1.2), // number counters
  sliderHint: t(2.6), // before/after handle showing it can move
  line: t(0.45), // one line of the big headline being printed
  receipt: t(2.4), // price list printing out
  intro: t(0.6), // first-visit logo intro
};

export const stagger = {
  rows: t(0.06),
  grid: t(0.08),
  cards: t(0.1),
};

/** When each hero element starts after page load. */
export const heroStart = {
  headline: t(0.2),
  kiosk: t(0.3),
  stats: t(0.9),
  buttons: t(0.8),
};

/** Length of one cycle for each endless animation. */
export const loop = {
  files: t(7), // files flying into the kiosk
  ticker: t(30),
  float: t(5),
  glow: t(2.5),
  kioskDemo: t(15.4), // all 7 steps on the kiosk screen, 2.2 s each
  stepScan: t(6),
  stepUpload: t(7),
  stepPay: t(6),
  stepCollect: t(7),
  shine: t(4),
};

/** How far things move. */
export const distance = { reveal: 48, cards: 64, kioskScroll: -60 };

export const features = {
  intro: true,
  customCursor: false, // desktop only: navy dot with a trailing ring
};

/** The same values as CSS variables, used by app/motion.css. */
export const motionCssVars = Object.fromEntries([
  ["--ease-out", `cubic-bezier(${easeOut.join(",")})`],
  ...Object.entries(duration).map(([key, value]) => [`--duration-${key}`, `${value}s`]),
  ...Object.entries(stagger).map(([key, value]) => [`--stagger-${key}`, `${value}s`]),
  ...Object.entries(heroStart).map(([key, value]) => [`--start-${key}`, `${value}s`]),
  ...Object.entries(loop).map(([key, value]) => [`--loop-${key}`, `${value}s`]),
]) as React.CSSProperties;
