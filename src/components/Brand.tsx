import { Image } from 'expo-image';
import { StyleSheet, Text, View, type TextStyle } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { colors, fonts } from '@/theme/tokens';

const CREST = require('@/assets/images/scratchjack-crest.webp');

/** "SCRATCH" (white) + "JACK" (red), Anton. */
export function Wordmark({ size = 32, style }: { size?: number; style?: TextStyle }) {
  return (
    <Text style={[{ fontFamily: fonts.display, fontSize: size, letterSpacing: 0.5, lineHeight: size }, style]}>
      <Text style={{ color: '#fff' }}>SCRATCH</Text>
      <Text style={{ color: colors.red }}>JACK</Text>
    </Text>
  );
}

/** Transparent king-on-shield crest with a soft gold glow halo. */
export function Crest({ size = 118, glow = 0.5 }: { size?: number; glow?: number }) {
  const pad = size * 0.35;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg
        style={[StyleSheet.absoluteFill, { margin: -pad, width: size + pad * 2, height: size + pad * 2 }]}
        pointerEvents="none">
        <Defs>
          <RadialGradient id="crestGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="rgb(255,200,61)" stopOpacity={glow} />
            <Stop offset="0.55" stopColor="rgb(255,200,61)" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#crestGlow)" />
      </Svg>
      <Image source={CREST} style={{ width: size, height: size }} contentFit="contain" />
    </View>
  );
}
