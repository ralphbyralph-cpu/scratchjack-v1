import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FloatView } from '@/components/Animations';
import { Background } from '@/components/Background';
import { Crest, Wordmark } from '@/components/Brand';
import { AppleIcon } from '@/components/icons';
import { usePlayer } from '@/state/usePlayer';
import { colors, fonts, glow, gradients, radius } from '@/theme/tokens';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const authMode = usePlayer((s) => s.authMode);
  const setAuthMode = usePlayer((s) => s.setAuthMode);
  const login = usePlayer((s) => s.login);
  const signup = authMode === 'signup';
  const [, setForm] = useState({ name: '', email: '', password: '' });

  const onAuth = () => {
    login();
    router.replace('/');
  };

  return (
    <Background>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 44, paddingBottom: insets.bottom + 44 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Brand */}
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <FloatView duration={2000}>
            <Crest size={118} glow={0.5} />
          </FloatView>
          <Wordmark size={32} style={{ marginTop: 12 }} />
          <Text style={styles.subtitle}>
            {signup ? 'Create your free account' : 'Welcome back, high roller'}
          </Text>
        </View>

        {/* Segmented toggle */}
        <View style={styles.segment}>
          <Segment label="Log In" active={!signup} onPress={() => setAuthMode('login')} />
          <Segment label="Sign Up" active={signup} onPress={() => setAuthMode('signup')} />
        </View>

        {/* Inputs */}
        {signup && (
          <Field placeholder="Display name" onChangeText={(name) => setForm((f) => ({ ...f, name }))} />
        )}
        <Field
          placeholder="Email address"
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={(email) => setForm((f) => ({ ...f, email }))}
        />
        <Field
          placeholder="Password"
          secureTextEntry
          onChangeText={(password) => setForm((f) => ({ ...f, password }))}
        />

        {/* Primary */}
        <Pressable onPress={onAuth} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
          <LinearGradient
            colors={gradients.gold}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.primary, glow(colors.gold, 22, 0.5)]}>
            <Text style={styles.primaryText}>{signup ? 'Create Account' : 'Log In'}</Text>
          </LinearGradient>
        </Pressable>

        {/* OR divider */}
        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.or}>OR</Text>
          <View style={styles.divider} />
        </View>

        {/* SSO */}
        <View style={{ gap: 10 }}>
          <Pressable onPress={onAuth} style={({ pressed }) => [styles.sso, { opacity: pressed ? 0.85 : 1 }]}>
            <AppleIcon size={17} color="#fff" />
            <Text style={styles.ssoText}>Continue with Apple</Text>
          </Pressable>
          <Pressable onPress={onAuth} style={({ pressed }) => [styles.sso, { opacity: pressed ? 0.85 : 1 }]}>
            <View style={styles.googleG}>
              <Text style={styles.googleGText}>G</Text>
            </View>
            <Text style={styles.ssoText}>Continue with Google</Text>
          </Pressable>
        </View>

        {/* Footer */}
        <View style={{ alignItems: 'center', marginTop: 22 }}>
          <View style={styles.agePill}>
            <Text style={styles.agePillText}>21+ · PLAY RESPONSIBLY</Text>
          </View>
          <Text style={styles.terms}>By continuing you agree to our Terms & Privacy Policy.</Text>
        </View>
      </ScrollView>
    </Background>
  );
}

function Segment({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  if (active) {
    return (
      <Pressable style={{ flex: 1 }} onPress={onPress}>
        <LinearGradient
          colors={gradients.gold}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.segActive}>
          <Text style={styles.segActiveText}>{label}</Text>
        </LinearGradient>
      </Pressable>
    );
  }
  return (
    <Pressable style={[{ flex: 1 }, styles.segInactive]} onPress={onPress}>
      <Text style={styles.segInactiveText}>{label}</Text>
    </Pressable>
  );
}

function Field(props: React.ComponentProps<typeof TextInput>) {
  return (
    <TextInput {...props} placeholderTextColor={colors.muted} style={styles.input} />
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 26 },
  subtitle: {
    fontFamily: fonts.mono,
    fontSize: 13,
    color: colors.muted,
    marginTop: 8,
    letterSpacing: 0.5,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255,200,61,0.2)',
    borderRadius: 13,
    padding: 4,
    marginBottom: 18,
  },
  segActive: { paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  segActiveText: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.textOnLight },
  segInactive: { paddingVertical: 10, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  segInactiveText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.muted },
  input: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.input,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: '#fff',
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    marginBottom: 12,
  },
  primary: { paddingVertical: 15, borderRadius: 13, alignItems: 'center', marginTop: 4 },
  primaryText: { fontFamily: fonts.bodyExtraBold, fontSize: 16, color: colors.textOnLight },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 18 },
  divider: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  or: { fontFamily: fonts.mono, fontSize: 10, color: colors.mutedDim, letterSpacing: 1 },
  sso: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 12,
    paddingVertical: 13,
  },
  ssoText: { fontFamily: fonts.bodyBold, fontSize: 14, color: '#fff' },
  googleG: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleGText: { fontFamily: fonts.bodyExtraBold, fontSize: 12, color: '#4285F4' },
  agePill: {
    borderWidth: 1,
    borderColor: 'rgba(255,59,82,0.4)',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 11,
  },
  agePillText: { fontFamily: fonts.monoBold, fontSize: 9, color: colors.redSoft, letterSpacing: 1 },
  terms: { fontSize: 11, color: colors.mutedDim2, lineHeight: 16.5, marginTop: 10, textAlign: 'center' },
});
