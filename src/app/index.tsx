import { Redirect } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { AppTabBar, type TabKey } from '@/components/AppTabBar';
import { Background } from '@/components/Background';
import GuideScreen from '@/screens/Guide';
import RankingsScreen from '@/screens/Rankings';
import ResearchScreen from '@/screens/Research';
import RewardsScreen from '@/screens/Rewards';
import VideosScreen from '@/screens/Videos';
import { usePlayer } from '@/state/usePlayer';

/**
 * Authed app shell: persistent header + the five tabs, driven by local tab
 * state (one tab renders at a time, mirroring the prototype). Unauthenticated
 * users are redirected to the login gate.
 */
export default function Index() {
  const authed = usePlayer((s) => s.authed);
  const [tab, setTab] = useState<TabKey>('rankings');

  if (!authed) {
    return <Redirect href="/login" />;
  }

  return (
    <Background>
      <AppHeader />
      <View style={{ flex: 1 }}>
        {tab === 'rankings' && <RankingsScreen />}
        {tab === 'videos' && <VideosScreen />}
        {tab === 'guide' && <GuideScreen />}
        {tab === 'research' && <ResearchScreen />}
        {tab === 'rewards' && <RewardsScreen />}
      </View>
      <AppTabBar active={tab} onChange={setTab} />
    </Background>
  );
}
