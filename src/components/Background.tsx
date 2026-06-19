import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { colors, gradients } from '@/theme/tokens';

/**
 * Shared felt-gradient backdrop.
 * Base vertical linear (#0a2a1d -> #061712 -> #04100b) with a top-centered radial
 * felt glow — the native equivalent of the prototype's layered CSS background.
 */
export function Background({ children }: { children?: ReactNode }) {
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={gradients.appBg}
        locations={gradients.appBgLocations}
        style={StyleSheet.absoluteFill}
      />
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs>
          <RadialGradient id="feltGlow" cx="50%" cy="2%" rx="80%" ry="55%">
            <Stop offset="0" stopColor="rgb(20,80,54)" stopOpacity={0.65} />
            <Stop offset="0.6" stopColor="rgb(20,80,54)" stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="cyanGlow" cx="50%" cy="118%" rx="80%" ry="60%">
            <Stop offset="0" stopColor="rgb(52,228,214)" stopOpacity={0.08} />
            <Stop offset="0.6" stopColor="rgb(52,228,214)" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#feltGlow)" />
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#cyanGlow)" />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bgDeep },
});
