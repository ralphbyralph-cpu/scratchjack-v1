/**
 * ScratchJack design tokens.
 * Ported 1:1 from the design handoff (README "Design Tokens") and the HTML prototype.
 * CSS px map directly to React Native density-independent units.
 */

export const colors = {
  bgDeep: '#04100b', // darkest background stop
  bgFeltDark: '#061712', // felt-green gradient mid/dark stop
  bgFeltLight: '#0a2a1d', // felt-green gradient light stop
  feltGlow: 'rgba(20,80,54,0.65)', // top radial glow

  gold: '#FFC83D', // primary accent
  goldBright: '#FFE39A', // bright gold text
  goldDeep: '#C8922A', // gold gradient dark stop
  gold24: '#FFD24A', // gold gradient light stop (medals/buttons)

  cyan: '#34E4D6', // secondary neon (links, state picker)
  magenta: '#FF4D9D', // tertiary neon (Research accent, 24/7 stat)
  red: '#FF3B52', // brand red ("JACK", YouTube/subscribe)
  redSoft: '#FF8AA0', // streak count
  redSoft2: '#FF6B7A', // negative EV
  navy: '#16265E', // brand navy (card gradients)
  green: '#38E08A', // positive EV, success/earned
  purple: '#9D7CFF', // "Behind the Scenes" category chip

  textPrimary: '#F6F1E4', // warm white body text
  textOnLight: '#0a1f17', // text on gold surfaces
  muted: '#8FA89A', // secondary labels
  mutedDim: '#5d7a6c', // tertiary / inactive tab
  mutedDim2: '#6f8a7c',
  bodyText: '#A9C0B3', // paragraph copy
  bodyText2: '#C4D6CB',
} as const;

/** Gradient stop pairs/arrays for expo-linear-gradient. */
export const gradients = {
  // App background base linear (top -> bottom). The radial felt glow is layered separately.
  appBg: ['#0a2a1d', '#061712', '#04100b'] as const,
  appBgLocations: [0, 0.55, 1] as const,

  gold: ['#FFD24A', '#C8922A'] as const, // 145deg
  evPositive: ['#38E08A', '#FFC83D'] as const, // 90deg
  evNegative: ['#C8283A', '#FF6B7A'] as const, // 90deg
  xp: ['#34E4D6', '#FFC83D'] as const, // 90deg
  playerCard: ['rgba(22,38,94,0.5)', 'rgba(10,42,29,0.55)'] as const, // 145deg
  statCard: ['rgba(22,38,94,0.5)', 'rgba(10,42,29,0.5)'] as const, // 145deg
  topBet: ['#0c3322', '#06231a'] as const, // 145deg

  medal1: ['#FFD24A', '#C8922A'] as const,
  medal2: ['#E2E8F0', '#9AA6B2'] as const,
  medal3: ['#E0964A', '#B36A28'] as const,

  // Per-step Guide tile gradients
  guideGold: ['#FFD24A', '#C8922A'] as const,
  guideCyan: ['#34E4D6', '#1c8a80'] as const,
  guideMagenta: ['#FF4D9D', '#b32d6c'] as const,
  guideGreen: ['#38E08A', '#1c8a50'] as const,
} as const;

/** Diagonal-stripe placeholder tint pairs (Videos / Research thumbnails). */
export const palette: readonly (readonly [string, string])[] = [
  ['#1c5a52', '#0e3b36'],
  ['#5a1c44', '#3b0e2c'],
  ['#5a4a1c', '#3b300e'],
  ['#5a1c25', '#3b0e16'],
  ['#1c2a5a', '#0e163b'],
  ['#1c5a32', '#0e3b20'],
];

export const fonts = {
  display: 'Anton_400Regular', // marquee titles, big numbers
  bodyRegular: 'Outfit_400Regular',
  bodyMedium: 'Outfit_500Medium',
  bodySemiBold: 'Outfit_600SemiBold',
  bodyBold: 'Outfit_700Bold',
  bodyExtraBold: 'Outfit_800ExtraBold',
  mono: 'SpaceMono_400Regular',
  monoBold: 'SpaceMono_700Bold',
} as const;

export const radius = {
  pill: 999,
  card: 14,
  cardLg: 18,
  input: 12,
  tile: 13,
  tileSm: 9,
} as const;

export const spacing = {
  screenH: 18, // horizontal screen padding
  screenTop: 14,
  screenBottom: 28,
  cardGap: 10,
} as const;

/** Common neon-glow shadow helper (iOS shadow + Android elevation). */
export function glow(color: string, radius = 18, opacity = 0.5) {
  return {
    shadowColor: color,
    shadowOpacity: opacity,
    shadowRadius: radius,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  };
}
