import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Crest, Wordmark } from '@/components/Brand';
import { FlameIcon, StarIcon } from '@/components/icons';
import { usePlayer } from '@/state/usePlayer';
import { colors, fonts } from '@/theme/tokens';

/** Persistent app header: logo + wordmark, coins chip, streak chip. */
export function AppHeader() {
  const insets = useSafeAreaInsets();
  const coins = usePlayer((s) => s.coins);
  const streak = usePlayer((s) => s.streak);

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <View style={styles.brand}>
        <Crest size={46} glow={0.5} />
        <Wordmark size={22} />
      </View>
      <View style={styles.chips}>
        <View style={[styles.chip, styles.coinChip]}>
          <StarIcon size={13} color={colors.gold} />
          <Text style={[styles.chipText, { color: colors.goldBright }]}>{coins.toLocaleString('en-US')}</Text>
        </View>
        <View style={[styles.chip, styles.streakChip]}>
          <FlameIcon size={13} color={colors.redSoft2} />
          <Text style={[styles.chipText, { color: colors.redSoft }]}>{streak}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: 18,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  chips: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', borderRadius: 999, borderWidth: 1 },
  coinChip: {
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 11,
    backgroundColor: 'rgba(255,200,61,0.12)',
    borderColor: 'rgba(255,200,61,0.4)',
  },
  streakChip: {
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255,59,82,0.14)',
    borderColor: 'rgba(255,77,120,0.4)',
  },
  chipText: { fontFamily: fonts.monoBold, fontSize: 13 },
});
