import { BlurView } from 'expo-blur';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  GuideIcon,
  type IconProps,
  RankingsIcon,
  ResearchIcon,
  RewardsIcon,
  VideosIcon,
} from '@/components/icons';
import { colors, fonts } from '@/theme/tokens';

export type TabKey = 'rankings' | 'videos' | 'guide' | 'research' | 'rewards';

const TABS: { key: TabKey; label: string; Icon: (p: IconProps) => React.JSX.Element }[] = [
  { key: 'rankings', label: 'Rankings', Icon: RankingsIcon },
  { key: 'videos', label: 'Videos', Icon: VideosIcon },
  { key: 'guide', label: 'Guide', Icon: GuideIcon },
  { key: 'research', label: 'Research', Icon: ResearchIcon },
  { key: 'rewards', label: 'Rewards', Icon: RewardsIcon },
];

/** Frosted-glass bottom tab bar with gold hairline + neon active state. */
export function AppTabBar({ active, onChange }: { active: TabKey; onChange: (key: TabKey) => void }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 12) + 6 }]}>
      <BlurView intensity={24} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, styles.tint]} />
      {TABS.map((tab) => {
        const focused = active === tab.key;
        const color = focused ? colors.gold : colors.mutedDim;
        return (
          <Pressable key={tab.key} style={styles.tab} onPress={() => onChange(tab.key)} hitSlop={6}>
            <View style={[styles.iconWrap, focused && styles.iconGlow]}>
              <tab.Icon size={22} color={color} />
            </View>
            <Text
              style={[
                styles.label,
                { color },
                focused && {
                  textShadowColor: 'rgba(255,200,61,0.7)',
                  textShadowRadius: 12,
                  textShadowOffset: { width: 0, height: 0 },
                },
              ]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    paddingTop: 8,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,200,61,0.18)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.55,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: -8 },
    elevation: 24,
  },
  tint: { backgroundColor: 'rgba(4,16,11,0.9)' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: 6 },
  iconWrap: { transform: [{ translateY: 0 }] },
  iconGlow: {
    transform: [{ translateY: -1 }],
    shadowColor: colors.gold,
    shadowOpacity: 0.7,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 10 },
});
