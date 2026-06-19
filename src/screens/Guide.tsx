import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ScreenScroll, ScreenTitle, SectionLabel } from '@/components/ui';
import { FAQS, GUIDE_STEPS } from '@/data/content';
import { colors, fonts, glow, gradients } from '@/theme/tokens';

const STEP_GRADIENTS = [gradients.guideGold, gradients.guideCyan, gradients.guideMagenta, gradients.guideGreen];
const STEP_GLOWS = ['rgba(255,200,61,0.5)', 'rgba(52,228,214,0.5)', 'rgba(255,77,157,0.5)', 'rgba(56,224,138,0.5)'];

export default function GuideScreen() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ScreenScroll>
      <ScreenTitle title="GUIDE" subtitle="HOW SCRATCHJACK BEATS THE ODDS" glow="rgba(255,200,61,0.35)" />

      {/* Steps */}
      <View style={{ gap: 12, marginBottom: 24 }}>
        {GUIDE_STEPS.map((g, i) => (
          <View key={g.n} style={styles.step}>
            <LinearGradient
              colors={STEP_GRADIENTS[i % 4]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.numTile, glow(STEP_GLOWS[i % 4], 14, 1)]}>
              <Text style={styles.num}>{g.n}</Text>
            </LinearGradient>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.stepTitle}>{g.title}</Text>
              <Text style={styles.stepText}>{g.text}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* FAQ */}
      <SectionLabel>FREQUENTLY ASKED</SectionLabel>
      <View style={{ gap: 8 }}>
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <View key={f.q} style={styles.faq}>
              <Pressable style={styles.faqHeader} onPress={() => setOpen(isOpen ? null : i)}>
                <Text style={styles.faqQ}>{f.q}</Text>
                <Text style={styles.faqSign}>{isOpen ? '−' : '+'}</Text>
              </Pressable>
              {isOpen && <Text style={styles.faqA}>{f.a}</Text>}
            </View>
          );
        })}
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  step: {
    flexDirection: 'row',
    gap: 14,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 15,
    padding: 15,
  },
  numTile: { width: 40, height: 40, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  num: { fontFamily: fonts.display, fontSize: 18, color: colors.textOnLight },
  stepTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: '#fff' },
  stepText: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.bodyText, marginTop: 4, lineHeight: 18 },

  faq: {
    backgroundColor: 'rgba(22,38,94,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(52,228,214,0.2)',
    borderRadius: 13,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
  },
  faqQ: { flex: 1, fontFamily: fonts.bodySemiBold, fontSize: 14, color: '#fff' },
  faqSign: { color: colors.cyan, fontSize: 18, fontFamily: fonts.bodyRegular },
  faqA: { paddingHorizontal: 15, paddingBottom: 15, fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.bodyText, lineHeight: 19.5 },
});
