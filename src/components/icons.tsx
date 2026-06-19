import Svg, { Circle, Path, Rect } from 'react-native-svg';

/**
 * SVG icons ported verbatim from the prototype's inline <svg> paths so the
 * metaphors match pixel-for-pixel.
 */
export type IconProps = { size?: number; color?: string };

// ---- Bottom tab icons ----

export function RankingsIcon({ size = 22, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Rect x="3" y="13" width="4.5" height="8" rx="1" />
      <Rect x="9.75" y="8" width="4.5" height="13" rx="1" />
      <Rect x="16.5" y="4" width="4.5" height="17" rx="1" />
    </Svg>
  );
}

export function VideosIcon({ size = 22, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
      <Rect x="3" y="5" width="18" height="14" rx="3" />
      <Path d="M10 9l5 3-5 3z" fill={color} stroke="none" />
    </Svg>
  );
}

export function GuideIcon({ size = 22, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M9.5 9.5a2.5 2.5 0 113.5 2.3c-.8.4-1 .8-1 1.7" strokeLinecap="round" />
      <Circle cx="12" cy="16.5" r="1" fill={color} stroke="none" />
    </Svg>
  );
}

export function ResearchIcon({ size = 22, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
      <Rect x="5" y="3" width="14" height="18" rx="2" />
      <Path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
    </Svg>
  );
}

export function RewardsIcon({ size = 22, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M12 11v5" strokeLinecap="round" />
      <Circle cx="12" cy="7.5" r="1.1" fill={color} stroke="none" />
    </Svg>
  );
}

// ---- Misc icons ----

export function StarIcon({ size = 13, color = '#FFC83D' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.7 5 20.4l1.4-6.8L1.3 9l6.9-.7z" />
    </Svg>
  );
}

export function FlameIcon({ size = 13, color = '#FF6B7A' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 2c1 3-1 5-2 7s-1 4 2 4c2 0 3-2 2-4 2 1 4 4 2 8-2 3-6 4-9 2-4-2-5-7-2-11 1-2 3-3 5-6z" />
    </Svg>
  );
}

export function PinIcon({ size = 15, color = '#34E4D6' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
      <Path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z" />
      <Circle cx="12" cy="9" r="2.5" />
    </Svg>
  );
}

export function PlayIcon({ size = 24, color = '#FF3B52' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M8 5v14l11-7z" />
    </Svg>
  );
}

export function AppleIcon({ size = 17, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.3-1.6 2.7-.4 6.8 1.1 9 .8 1.1 1.6 2.3 2.8 2.2 1.1 0 1.6-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.1.9-1.3 1.2-2.5 1.2-2.6 0 0-2.4-.9-2.4-3.7zM14.2 5.6c.6-.8 1-1.8.9-2.9-.9 0-2 .6-2.6 1.3-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.1z" />
    </Svg>
  );
}

export function YouTubeIcon({ size = 20, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M21.6 7.2a2.8 2.8 0 00-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 00-2 2A29 29 0 002 12a29 29 0 00.4 4.8 2.8 2.8 0 002 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 002-2A29 29 0 0022 12a29 29 0 00-.4-4.8zM10 15V9l5.2 3z" />
    </Svg>
  );
}
