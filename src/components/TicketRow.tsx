import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { evBarPct, evLabel, type Ticket } from '@/data/content';
import { colors, fonts, gradients } from '@/theme/tokens';

const MEDALS: Record<number, readonly [string, string]> = {
  1: gradients.medal1,
  2: gradients.medal2,
  3: gradients.medal3,
};

/** A single EV-ranked scratch ticket row. Rank #1 is gold-emphasized. */
export function TicketRow({ ticket }: { ticket: Ticket }) {
  const positive = ticket.ev >= 0;
  const medal = MEDALS[ticket.rank];
  const isTop = ticket.rank === 1;

  return (
    <View style={[styles.row, isTop ? styles.rowTop : styles.rowDefault]}>
      {isTop && (
        <LinearGradient
          colors={['rgba(255,200,61,0.14)', 'rgba(255,255,255,0.04)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      )}

      {/* Rank medal */}
      {medal ? (
        <LinearGradient colors={medal} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.medal}>
          <Text style={[styles.medalText, { color: colors.textOnLight }]}>{ticket.rank}</Text>
        </LinearGradient>
      ) : (
        <View style={[styles.medal, styles.medalPlain]}>
          <Text style={[styles.medalText, { color: colors.muted }]}>{ticket.rank}</Text>
        </View>
      )}

      {/* Name + meta + EV bar */}
      <View style={styles.middle}>
        <Text style={styles.name} numberOfLines={1}>
          {ticket.name}
        </Text>
        <Text style={styles.meta}>
          ${ticket.price} · {ticket.odds} · {ticket.left} left
        </Text>
        <View style={styles.barTrack}>
          <LinearGradient
            colors={positive ? gradients.evPositive : gradients.evNegative}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.barFill, { width: `${evBarPct(ticket.ev)}%` }]}
          />
        </View>
      </View>

      {/* EV value */}
      <View style={styles.right}>
        <Text style={[styles.ev, { color: positive ? colors.green : colors.redSoft2 }]}>
          {evLabel(ticket.ev)}
        </Text>
        <Text style={styles.evCaption}>NET EV</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  rowDefault: { backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' },
  rowTop: {
    borderColor: 'rgba(255,200,61,0.5)',
    backgroundColor: 'transparent',
    shadowColor: colors.gold,
    shadowOpacity: 0.2,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  medal: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  medalPlain: { backgroundColor: 'rgba(255,255,255,0.08)' },
  medalText: { fontFamily: fonts.display, fontSize: 16 },
  middle: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.bodyBold, fontSize: 15, color: '#fff' },
  meta: { fontFamily: fonts.mono, fontSize: 10, color: colors.muted, marginTop: 3, marginBottom: 6 },
  barTrack: { height: 4, borderRadius: 99, backgroundColor: 'rgba(0,0,0,0.35)', overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 99 },
  right: { alignItems: 'flex-end' },
  ev: { fontFamily: fonts.display, fontSize: 18, lineHeight: 18 },
  evCaption: {
    fontFamily: fonts.mono,
    fontSize: 8,
    color: colors.mutedDim2,
    letterSpacing: 0.5,
    marginTop: 3,
  },
});
