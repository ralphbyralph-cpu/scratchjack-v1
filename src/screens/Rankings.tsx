import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BlinkText, FloatView } from '@/components/Animations';
import { PinIcon } from '@/components/icons';
import { ScratchCard } from '@/components/ScratchCard';
import { TicketRow } from '@/components/TicketRow';
import { ScreenScroll } from '@/components/ui';
import { evLabel, levelTitle, STATES, TICKETS, XP } from '@/data/content';
import { usePlayer } from '@/state/usePlayer';
import { colors, fonts, glow, gradients } from '@/theme/tokens';

const TODAY = 5; // current day in the 7-day check-in week

export default function RankingsScreen() {
  const stateName = usePlayer((s) => s.stateName);
  const setStateName = usePlayer((s) => s.setStateName);
  const level = usePlayer((s) => s.level);
  const streak = usePlayer((s) => s.streak);
  const claimed = usePlayer((s) => s.claimed);
  const claim = usePlayer((s) => s.claim);
  const scratched = usePlayer((s) => s.scratched);
  const reveal = usePlayer((s) => s.reveal);
  const [pickerOpen, setPickerOpen] = useState(false);

  const top = TICKETS[0];

  return (
    <ScreenScroll>
      {/* Title */}
      <View style={{ marginBottom: 14 }}>
        <Text style={styles.title}>RANKINGS</Text>
        <Text style={styles.subtitle}>EV-RANKED SCRATCHERS · UPDATED TODAY</Text>
      </View>

      {/* State picker */}
      <View style={styles.pickerWrap}>
        <Pressable style={styles.pickerBtn} onPress={() => setPickerOpen((o) => !o)}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
            <PinIcon size={15} color={colors.cyan} />
            <Text style={styles.pickerState}>{stateName}</Text>
          </View>
          <Text style={styles.pickerChange}>CHANGE ▾</Text>
        </Pressable>
        {pickerOpen && (
          <View style={styles.dropdown}>
            <ScrollView style={{ maxHeight: 218 }} nestedScrollEnabled showsVerticalScrollIndicator={false}>
              {STATES.map((st) => (
                <Pressable
                  key={st}
                  style={({ pressed }) => [styles.dropdownItem, pressed && styles.dropdownItemActive]}
                  onPress={() => {
                    setStateName(st);
                    setPickerOpen(false);
                  }}>
                  <Text style={styles.dropdownText}>{st}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Player / streak card */}
      <LinearGradient
        colors={gradients.playerCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.playerCard}>
        <View style={styles.playerTop}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11 }}>
            <LinearGradient
              colors={gradients.gold}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.levelTile, glow(colors.gold, 18, 0.5)]}>
              <Text style={styles.levelNum}>{level}</Text>
            </LinearGradient>
            <View>
              <Text style={styles.playerTitle}>{levelTitle(level)}</Text>
              <Text style={styles.playerXp}>
                LVL {level} · {XP.label}
              </Text>
            </View>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.streakNum}>{streak}</Text>
            <Text style={styles.streakLabel}>DAY STREAK</Text>
          </View>
        </View>

        {/* XP bar */}
        <View style={styles.xpTrack}>
          <LinearGradient
            colors={gradients.xp}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.xpFill, { width: `${XP.pct}%` }, glow(colors.cyan, 12, 0.6)]}
          />
        </View>

        <View style={styles.divider} />

        {/* Daily check-in */}
        <View style={styles.checkinRow}>
          <View style={styles.checkinLeft}>
            <Text style={styles.checkinLabel}>DAILY CHECK-IN</Text>
            <View style={styles.dotsRow}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => {
                const done = n < TODAY || (n === TODAY && claimed);
                const isToday = n === TODAY && !claimed;
                if (done) {
                  return (
                    <LinearGradient
                      key={n}
                      colors={gradients.gold}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.dot}>
                      <Text style={[styles.dotText, { color: colors.textOnLight }]}>✓</Text>
                    </LinearGradient>
                  );
                }
                if (isToday) {
                  return (
                    <View key={n} style={[styles.dot, styles.dotToday, glow(colors.gold, 12, 0.6)]}>
                      <Text style={[styles.dotText, { color: colors.gold }]}>{n}</Text>
                    </View>
                  );
                }
                return (
                  <View key={n} style={[styles.dot, styles.dotFuture]}>
                    <Text style={[styles.dotText, { color: colors.mutedDim }]}>{n}</Text>
                  </View>
                );
              })}
            </View>
          </View>

          {claimed ? (
            <View style={[styles.claim, styles.claimDone]}>
              <Text style={styles.claimDoneText}>CLAIMED ✓</Text>
            </View>
          ) : (
            <Pressable onPress={claim}>
              <LinearGradient
                colors={gradients.gold}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.claim, glow(colors.gold, 16, 0.5)]}>
                <Text style={styles.claimText}>CLAIM +250 ★</Text>
              </LinearGradient>
            </Pressable>
          )}
        </View>
      </LinearGradient>

      {/* Top Bet scratch hero */}
      <View style={{ marginBottom: 22 }}>
        <View style={styles.topBetHeader}>
          <Text style={styles.topBetTitle}>★ TODAY&apos;S TOP BET</Text>
          <BlinkText style={styles.topBetHint}>SCRATCH TO REVEAL</BlinkText>
        </View>
        <View style={{ position: 'relative' }}>
          <ScratchCard revealed={scratched} onReveal={reveal}>
            <Text style={styles.heroEyebrow}>{stateName.toUpperCase()} · #1 RANKED</Text>
            <Text style={styles.heroName}>
              ${top.price} · {top.name.toUpperCase()}
            </Text>
            <View style={{ flexDirection: 'row', gap: 22 }}>
              <HeroStat value={evLabel(top.ev)} label="NET EV" color={colors.green} />
              <HeroStat value={top.left} label="TOP PRIZES LEFT" color="#fff" />
              <HeroStat value={top.odds} label="WIN ODDS" color={colors.gold} />
            </View>
          </ScratchCard>
          {scratched && (
            <FloatView style={styles.pill} duration={1250}>
              <Text style={styles.pillText}>✓ REVEALED +50 ★</Text>
            </FloatView>
          )}
        </View>
      </View>

      {/* Full rankings list */}
      <Text style={styles.listLabel}>FULL RANKINGS · {stateName}</Text>
      <View style={{ gap: 10 }}>
        {TICKETS.map((t) => (
          <TicketRow key={t.rank} ticket={t} />
        ))}
      </View>
    </ScreenScroll>
  );
}

function HeroStat({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <View>
      <Text style={[styles.heroStatValue, { color }]}>{value}</Text>
      <Text style={styles.heroStatLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 36,
    color: '#fff',
    textShadowColor: 'rgba(52,228,214,0.35)',
    textShadowRadius: 20,
    textShadowOffset: { width: 0, height: 0 },
  },
  subtitle: { fontFamily: fonts.mono, fontSize: 11, color: colors.muted, marginTop: 5, letterSpacing: 1 },

  // State picker
  pickerWrap: { position: 'relative', marginBottom: 16, zIndex: 20 },
  pickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(22,38,94,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(52,228,214,0.35)',
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  pickerState: { fontFamily: fonts.bodyBold, fontSize: 16, color: '#fff' },
  pickerChange: { color: colors.cyan, fontSize: 11, fontFamily: fonts.mono, letterSpacing: 1 },
  dropdown: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    backgroundColor: '#0a2418',
    borderWidth: 1,
    borderColor: 'rgba(52,228,214,0.4)',
    borderRadius: 14,
    padding: 6,
    zIndex: 30,
    elevation: 30,
    shadowColor: '#000',
    shadowOpacity: 0.65,
    shadowRadius: 44,
    shadowOffset: { width: 0, height: 18 },
  },
  dropdownItem: { paddingVertical: 11, paddingHorizontal: 12, borderRadius: 9 },
  dropdownItemActive: { backgroundColor: 'rgba(52,228,214,0.12)' },
  dropdownText: { color: '#E8F5EE', fontFamily: fonts.bodyRegular, fontSize: 15 },

  // Player card
  playerCard: {
    borderWidth: 1,
    borderColor: 'rgba(255,200,61,0.25)',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    overflow: 'hidden',
  },
  playerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  levelTile: { width: 46, height: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  levelNum: { fontFamily: fonts.display, fontSize: 19, color: colors.textOnLight },
  playerTitle: { fontFamily: fonts.bodyExtraBold, fontSize: 16, color: '#fff' },
  playerXp: { fontFamily: fonts.mono, fontSize: 10, color: colors.muted, letterSpacing: 0.5, marginTop: 2 },
  streakNum: { fontFamily: fonts.display, fontSize: 26, color: colors.redSoft },
  streakLabel: { fontFamily: fonts.mono, fontSize: 9, color: colors.muted, letterSpacing: 1 },
  xpTrack: { height: 7, borderRadius: 99, backgroundColor: 'rgba(0,0,0,0.35)', overflow: 'hidden' },
  xpFill: { height: '100%', borderRadius: 99 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginTop: 14, marginBottom: 12 },
  checkinRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  checkinLeft: { flex: 1, minWidth: 0, marginRight: 4 },
  dotsRow: { flexDirection: 'row', justifyContent: 'space-between', maxWidth: 210 },
  checkinLabel: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.muted,
    letterSpacing: 1,
    marginBottom: 7,
  },
  dot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  dotToday: { backgroundColor: 'transparent', borderWidth: 2, borderColor: colors.gold },
  dotFuture: { backgroundColor: 'rgba(255,255,255,0.06)' },
  dotText: { fontFamily: fonts.monoBold, fontSize: 11 },
  claim: { paddingVertical: 11, paddingHorizontal: 14, borderRadius: 12 },
  claimText: { fontFamily: fonts.bodyExtraBold, fontSize: 12, color: colors.textOnLight },
  claimDone: { backgroundColor: 'rgba(56,224,138,0.15)', borderWidth: 1, borderColor: 'rgba(56,224,138,0.45)' },
  claimDoneText: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.green },

  // Top Bet
  topBetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 },
  topBetTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.gold,
    letterSpacing: 1,
    textShadowColor: 'rgba(255,200,61,0.5)',
    textShadowRadius: 12,
    textShadowOffset: { width: 0, height: 0 },
  },
  topBetHint: { fontFamily: fonts.mono, fontSize: 10, color: colors.cyan, letterSpacing: 1 },
  heroEyebrow: { fontFamily: fonts.mono, fontSize: 10, color: colors.cyan, letterSpacing: 1.5 },
  heroName: { fontFamily: fonts.display, fontSize: 25, color: '#fff', marginTop: 5, marginBottom: 14 },
  heroStatValue: { fontFamily: fonts.display, fontSize: 24 },
  heroStatLabel: { fontFamily: fonts.mono, fontSize: 9, color: colors.muted, letterSpacing: 0.5, marginTop: 3 },
  pill: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(56,224,138,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56,224,138,0.5)',
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 11,
    zIndex: 5,
  },
  pillText: { fontFamily: fonts.monoBold, fontSize: 10, color: colors.green, letterSpacing: 0.5 },

  listLabel: { fontFamily: fonts.mono, fontSize: 10, color: colors.muted, letterSpacing: 1.5, marginBottom: 10 },
});
