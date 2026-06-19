import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PlayIcon } from '@/components/icons';
import { StripeThumb } from '@/components/ui';
import { type Video } from '@/data/content';
import { openURL } from '@/lib/links';
import { colors, fonts } from '@/theme/tokens';

/** Grid episode card: striped thumbnail + small play button + duration + title. */
export function VideoCard({
  video,
  tint,
  width,
  href,
}: {
  video: Video;
  tint: readonly [string, string];
  width: number;
  href: string;
}) {
  return (
    <Pressable style={{ width }} onPress={() => openURL(href)}>
      <View style={styles.thumbWrap}>
        <StripeThumb t1={tint[0]} t2={tint[1]} stripe={10} style={styles.thumb} />
        <View style={styles.play}>
          <PlayIcon size={14} color={colors.red} />
        </View>
        <View style={styles.durChip}>
          <Text style={styles.durText}>{video.dur}</Text>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {video.title}
      </Text>
      <Text style={styles.views}>{video.views} views</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  thumbWrap: {
    position: 'relative',
    height: 96,
    borderRadius: 11,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  thumb: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  play: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 34,
    height: 34,
    marginLeft: -17,
    marginTop: -17,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  durChip: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 5,
    paddingVertical: 2,
    paddingHorizontal: 5,
  },
  durText: { color: '#fff', fontFamily: fonts.mono, fontSize: 9 },
  title: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: '#fff', marginTop: 7, lineHeight: 16 },
  views: { fontFamily: fonts.mono, fontSize: 10, color: colors.muted, marginTop: 3 },
});
