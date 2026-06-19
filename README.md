# ScratchJack — React Native / Expo

A native implementation of the **ScratchJack** scratch-off lottery odds tracker — a
gamified, Vegas-neon casino UI built from the design handoff. Login gate plus five tabs:
**Rankings, Videos, Guide, Research, Rewards**.

Built with **Expo SDK 56** (expo-router, React Native 0.85, React 19).

## Requirements

- **Node 20+** (Expo SDK 56 tooling requires it; this repo was scaffolded with Node 20.20).
- iOS Simulator / Android emulator, or the **Expo Go** app on a device.

## Get started

```bash
npm install
npx expo start
```

Then press `i` (iOS), `a` (Android), or `w` (web), or scan the QR code with Expo Go.
Everything runs in **Expo Go** — there are no custom native modules.

## Project structure

```
src/
  app/
    _layout.tsx        # root stack: fonts, splash, transparent nav theme
    index.tsx          # auth gate + authed shell (header + tab switcher + tab bar)
    login.tsx          # login / sign-up screen
  screens/             # the five tab bodies (Rankings, Videos, Guide, Research, Rewards)
  components/          # Background, AppHeader, AppTabBar, ScratchCard, TicketRow, ...
  theme/tokens.ts      # all design tokens (colors, gradients, type, radius, glow)
  data/content.ts      # sample data (states, tickets, videos, posts, guide, faq, badges)
  state/usePlayer.ts   # zustand store: coins, streak, level, scratched, claimed, auth
  lib/links.ts         # external-link helper (expo-web-browser)
assets/images/         # crest, app icon, splash
```

## Key libraries

- **expo-router** — auth-gated stack (login ↔ app).
- **expo-linear-gradient** — every gradient fill.
- **expo-blur** — frosted-glass tab bar.
- **react-native-svg** — all icons, the felt radial glow, striped thumbnails, and the
  scratch-to-reveal foil mask.
- **@expo-google-fonts/anton · /outfit · /space-mono** — the three typefaces.
- **zustand** — player/UI state.

## Implementation notes (deviations from the handoff)

The handoff is treated as the source of truth for visuals, copy, and behavior. Two
implementation choices differ from its *recommendations* (not its requirements):

1. **Scratch-to-reveal uses `react-native-svg` (luminance mask) instead of
   `@shopify/react-native-skia`.** The behavior is identical — a gold foil with
   "SCRATCH HERE", erase-on-drag via `PanResponder`, auto-complete at ~35% cleared
   (grid-estimated), `+50` coins, and the floating "✓ REVEALED +50 ★" pill — but the
   SVG approach runs in **Expo Go** with no custom dev build. Swapping in Skia later is
   a localized change in `components/ScratchCard.tsx`.

2. **The five tabs are driven by a local state switcher with a custom tab bar**
   (`app/index.tsx` + `components/AppTabBar.tsx`) rather than an `expo-router` `(tabs)`
   navigator. This renders exactly one tab at a time — matching the prototype — and
   avoids a react-native-web scene-layering quirk, so it behaves identically on web and
   native. Auth routing still uses expo-router.

Animations (logo float, "SCRATCH TO REVEAL" blink, REVEALED pill float) use the core RN
`Animated` API. `shadow*`/`textShadow*` props log web deprecation warnings — they remain
the correct API on native.

## Not implemented (out of scope for the design build)

Real auth providers, the live rankings/YouTube/check-in backends, and real video/post
thumbnails — these are the server-side pieces called out in the handoff. The login
buttons and check-in/scratch rewards are wired to the local store as in the prototype.

## Compliance

ScratchJack is an **informational odds tracker that does not sell tickets**. The UI keeps
21+ age-gating, responsible-gambling links (1-800-GAMBLER), and the not-a-lottery framing.
Review current App Store / Play Store policies for gambling-adjacent apps before release.
