import { Pressable, StyleSheet, Text, View } from 'react-native';

import { StripeThumb } from '@/components/ui';
import { CATEGORY_COLORS, type Post } from '@/data/content';
import { openURL } from '@/lib/links';
import { colors, fonts } from '@/theme/tokens';

/** Research post card: striped thumbnail + colored category chip + title + meta. */
export function PostCard({
  post,
  tint,
  href,
}: {
  post: Post;
  tint: readonly [string, string];
  href: string;
}) {
  return (
    <Pressable style={styles.card} onPress={() => openURL(href)}>
      <StripeThumb t1={tint[0]} t2={tint[1]} stripe={9} style={styles.thumb} />
      <View style={styles.body}>
        <View style={[styles.chip, { backgroundColor: CATEGORY_COLORS[post.cat] ?? colors.gold }]}>
          <Text style={styles.chipText}>{post.cat}</Text>
        </View>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.meta}>
          {post.date} · {post.read}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 13,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 15,
    padding: 12,
  },
  thumb: { width: 72, height: 72, borderRadius: 11 },
  body: { flex: 1, minWidth: 0, justifyContent: 'center' },
  chip: { alignSelf: 'flex-start', borderRadius: 6, paddingVertical: 3, paddingHorizontal: 8, marginBottom: 6 },
  chipText: { fontFamily: fonts.monoBold, fontSize: 9, color: colors.textOnLight, letterSpacing: 0.5 },
  title: { fontFamily: fonts.bodyBold, fontSize: 14, color: '#fff', lineHeight: 17.5 },
  meta: { fontFamily: fonts.mono, fontSize: 10, color: colors.muted, marginTop: 5 },
});
