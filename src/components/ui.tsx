import { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, Pattern, Rect } from 'react-native-svg';

import { colors, fonts } from '@/theme/tokens';

/** Standard scrollable screen body. Screen padding 14 / 18 / 28 (README). */
export function ScreenScroll({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.scrollContent, center && { alignItems: 'center' }]}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

/** Anton 36 screen title with neon text-glow + Space Mono subtitle. */
export function ScreenTitle({ title, subtitle, glow }: { title: string; subtitle: string; glow: string }) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text
        style={[
          styles.title,
          { textShadowColor: glow, textShadowRadius: 20, textShadowOffset: { width: 0, height: 0 } },
        ]}>
        {title}
      </Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

/** Small uppercase mono section label. */
export function SectionLabel({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style}>
      <Text style={styles.sectionLabel}>{children}</Text>
    </View>
  );
}

let stripeCounter = 0;

/** Diagonal-striped gradient placeholder thumbnail (135deg, two tints). */
export function StripeThumb({
  t1,
  t2,
  stripe = 13,
  style,
}: {
  t1: string;
  t2: string;
  stripe?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const id = `stripe-${(stripeCounter += 1)}`;
  const period = stripe * 2;
  return (
    <View style={[{ overflow: 'hidden' }, style]}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern
            id={id}
            width={period}
            height={period}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(135)">
            <Rect x={0} y={0} width={period} height={period} fill={t1} />
            <Rect x={0} y={0} width={stripe} height={period} fill={t2} />
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 18, paddingTop: 14, paddingBottom: 28 },
  title: { fontFamily: fonts.display, fontSize: 36, lineHeight: 36 * 0.95, color: '#fff' },
  subtitle: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.muted,
    marginTop: 5,
    letterSpacing: 1,
  },
  sectionLabel: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.muted,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
});
