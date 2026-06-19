import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { FloatView } from '@/components/Animations';
import { Crest, Wordmark } from '@/components/Brand';
import { YouTubeIcon } from '@/components/icons';
import { ScreenScroll, SectionLabel } from '@/components/ui';
import { BADGES, type Badge, REWARDS_COPY, URLS } from '@/data/content';
import { openURL } from '@/lib/links';
import { colors, fonts, glow, gradients } from '@/theme/tokens';

export default function RewardsScreen() {
  const { width } = useWindowDimensions();
  const badgeW = (width - 18 * 2 - 10) / 2;

  return (
    <ScreenScroll>
      {/* Hero */}
      <View style={{ alignItems: 'center', marginBottom: 22 }}>
        <FloatView duration={2000}>
          <Crest size={130} glow={0.5} />
        </FloatView>
        <Wordmark size={30} style={{ marginTop: 16 }} />
        <Text style={styles.tagline}>&quot;{REWARDS_COPY.tagline}&quot;</Text>
      </View>

      {/* Story */}
      <View style={styles.story}>
        <Text style={styles.storyText}>{REWARDS_COPY.story}</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {REWARDS_COPY.stats.map((s) => (
          <LinearGradient
            key={s.label}
            colors={gradients.statCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.statTile, { borderColor: s.border }]}>
            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </LinearGradient>
        ))}
      </View>

      {/* Badges */}
      <SectionLabel>YOUR BADGES</SectionLabel>
      <View style={styles.badgeGrid}>
        {BADGES.map((b) => (
          <BadgeTile key={b.name} badge={b} width={badgeW} />
        ))}
      </View>

      {/* Buttons */}
      <View style={{ gap: 10, marginBottom: 20 }}>
        <Pressable style={styles.ytBtn} onPress={() => openURL(URLS.youtube)}>
          <YouTubeIcon size={20} color="#fff" />
          <Text style={styles.ytText}>Subscribe on YouTube</Text>
        </Pressable>
        <Pressable style={styles.siteBtn} onPress={() => openURL(URLS.website)}>
          <Text style={styles.siteText}>Visit ScratchJack.com</Text>
        </Pressable>
      </View>

      {/* Legal footer */}
      <View style={styles.footer}>
        <View style={styles.agePill}>
          <Text style={styles.agePillText}>21+ · PLAY RESPONSIBLY</Text>
        </View>
        <Text style={styles.legal}>
          Gambling problem? Call 1-800-GAMBLER.{'\n'}ScratchJack is an informational tool and does not sell
          tickets.
        </Text>
      </View>
    </ScreenScroll>
  );
}

function BadgeTile({ badge, width }: { badge: Badge; width: number }) {
  if (badge.earned) {
    return (
      <LinearGradient
        colors={['rgba(255,200,61,0.16)', 'rgba(255,255,255,0.04)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.badge, { width, borderColor: 'rgba(255,200,61,0.4)' }]}>
        <LinearGradient colors={gradients.gold} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badgeIcon}>
          <Text style={[styles.badgeIconText, { color: colors.textOnLight }]}>{badge.icon}</Text>
        </LinearGradient>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.badgeName} numberOfLines={1}>
            {badge.name}
          </Text>
          <Text style={styles.badgeStatus}>EARNED</Text>
        </View>
      </LinearGradient>
    );
  }
  return (
    <View style={[styles.badge, styles.badgeLocked, { width }]}>
      <View style={[styles.badgeIcon, { backgroundColor: 'rgba(255,255,255,0.08)' }]}>
        <Text style={[styles.badgeIconText, { color: colors.mutedDim }]}>{badge.icon}</Text>
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={styles.badgeName} numberOfLines={1}>
          {badge.name}
        </Text>
        <Text style={styles.badgeStatus}>LOCKED</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tagline: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.gold, marginTop: 8, fontStyle: 'italic' },
  story: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 17,
    marginBottom: 16,
  },
  storyText: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.bodyText2, lineHeight: 21.7 },

  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statTile: { flex: 1, alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingVertical: 15, paddingHorizontal: 8 },
  statValue: { fontFamily: fonts.display, fontSize: 24 },
  statLabel: { fontFamily: fonts.mono, fontSize: 9, color: colors.muted, letterSpacing: 0.5, marginTop: 3 },

  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 22 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 13,
    paddingVertical: 11,
    paddingHorizontal: 12,
  },
  badgeLocked: { backgroundColor: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.07)', opacity: 0.45 },
  badgeIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  badgeIconText: { fontFamily: fonts.display, fontSize: 16 },
  badgeName: { fontFamily: fonts.bodyBold, fontSize: 13, color: '#fff' },
  badgeStatus: { fontFamily: fonts.mono, fontSize: 9, color: colors.muted, marginTop: 2 },

  ytBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.red,
    borderRadius: 13,
    paddingVertical: 14,
    ...glow(colors.red, 20, 0.4),
  },
  ytText: { fontFamily: fonts.bodyBold, fontSize: 15, color: '#fff' },
  siteBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,200,61,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,200,61,0.4)',
    borderRadius: 13,
    paddingVertical: 14,
  },
  siteText: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.goldBright },

  footer: { alignItems: 'center', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.08)', paddingTop: 16 },
  agePill: {
    borderWidth: 1,
    borderColor: 'rgba(255,59,82,0.4)',
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  agePillText: { fontFamily: fonts.monoBold, fontSize: 10, color: colors.redSoft, letterSpacing: 1 },
  legal: { fontSize: 11, color: '#7d9488', lineHeight: 16.5, textAlign: 'center' },
});
