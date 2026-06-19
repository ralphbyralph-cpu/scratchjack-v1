import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Crest } from '@/components/Brand';
import { PlayIcon } from '@/components/icons';
import { ScreenScroll, ScreenTitle, SectionLabel, StripeThumb } from '@/components/ui';
import { VideoCard } from '@/components/VideoCard';
import { FEATURED_VIDEO, URLS, VIDEOS } from '@/data/content';
import { openURL } from '@/lib/links';
import { colors, fonts, palette } from '@/theme/tokens';

export default function VideosScreen() {
  const { width } = useWindowDimensions();
  const cardW = (width - 18 * 2 - 13) / 2;
  const featuredTint = palette[0];

  return (
    <ScreenScroll>
      <ScreenTitle title="VIDEOS" subtitle="FRESH FROM THE CHANNEL" glow="rgba(255,59,82,0.4)" />

      {/* Channel bar */}
      <View style={styles.channel}>
        <Crest size={42} glow={0.4} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.channelName}>@ScratchJackOfficial</Text>
          <Text style={styles.channelMeta}>YouTube · 142K subscribers</Text>
        </View>
        <Pressable style={styles.subscribe} onPress={() => openURL(URLS.youtube)}>
          <Text style={styles.subscribeText}>SUBSCRIBE</Text>
        </Pressable>
      </View>

      {/* Featured */}
      <SectionLabel>LATEST UPLOAD</SectionLabel>
      <Pressable style={{ marginBottom: 20 }} onPress={() => openURL(URLS.youtube)}>
        <View style={styles.featuredThumb}>
          <StripeThumb t1={featuredTint[0]} t2={featuredTint[1]} stripe={13} style={StyleSheet.absoluteFill} />
          <View style={styles.scrim} />
          <View style={styles.featuredPlay}>
            <PlayIcon size={24} color={colors.red} />
          </View>
          <View style={styles.newChip}>
            <Text style={styles.newChipText}>NEW</Text>
          </View>
          <View style={styles.featuredDur}>
            <Text style={styles.featuredDurText}>{FEATURED_VIDEO.dur}</Text>
          </View>
        </View>
        <Text style={styles.featuredTitle}>{FEATURED_VIDEO.title}</Text>
        <Text style={styles.featuredMeta}>{FEATURED_VIDEO.meta}</Text>
      </Pressable>

      {/* Grid */}
      <SectionLabel>MORE EPISODES</SectionLabel>
      <View style={styles.grid}>
        {VIDEOS.map((v, i) => (
          <VideoCard key={v.title} video={v} tint={palette[i % palette.length]} width={cardW} href={URLS.youtube} />
        ))}
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  channel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,59,82,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,59,82,0.3)',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  channelName: { fontFamily: fonts.bodyBold, fontSize: 14, color: '#fff' },
  channelMeta: { fontFamily: fonts.mono, fontSize: 10, color: colors.muted, marginTop: 2 },
  subscribe: {
    backgroundColor: colors.red,
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: 15,
    shadowColor: colors.red,
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  subscribeText: { fontFamily: fonts.bodyBold, fontSize: 12, color: '#fff' },

  featuredThumb: {
    position: 'relative',
    height: 190,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  scrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(0,0,0,0.28)' },
  featuredPlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 58,
    height: 58,
    marginLeft: -29,
    marginTop: -29,
    borderRadius: 29,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.red,
    shadowOpacity: 0.5,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  newChip: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(255,59,82,0.9)',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  newChipText: { color: '#fff', fontFamily: fonts.monoBold, fontSize: 9, letterSpacing: 0.5 },
  featuredDur: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 7,
  },
  featuredDurText: { color: '#fff', fontFamily: fonts.mono, fontSize: 11 },
  featuredTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: '#fff', marginTop: 10, lineHeight: 20 },
  featuredMeta: { fontFamily: fonts.mono, fontSize: 11, color: colors.muted, marginTop: 4 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 13 },
});
