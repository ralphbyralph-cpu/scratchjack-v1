import { View } from 'react-native';

import { PostCard } from '@/components/PostCard';
import { ScreenScroll, ScreenTitle } from '@/components/ui';
import { POSTS, URLS } from '@/data/content';
import { palette } from '@/theme/tokens';

export default function ResearchScreen() {
  return (
    <ScreenScroll>
      <ScreenTitle title="RESEARCH" subtitle="DATA, METHODOLOGY & DEEP DIVES" glow="rgba(255,77,157,0.4)" />
      <View style={{ gap: 13 }}>
        {POSTS.map((p, i) => (
          <PostCard key={p.title} post={p} tint={palette[(i + 1) % palette.length]} href={URLS.website} />
        ))}
      </View>
    </ScreenScroll>
  );
}
