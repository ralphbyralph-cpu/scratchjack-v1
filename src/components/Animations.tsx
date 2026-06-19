import { ReactNode, useEffect, useRef } from 'react';
import { Animated, Easing, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

function useLoop(duration: number) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [duration, v]);
  return v;
}

/** Gentle vertical float: translateY 0 -> -amount -> 0 (logo/crest, REVEALED pill). */
export function FloatView({
  children,
  amount = 3,
  duration = 2000,
  style,
}: {
  children: ReactNode;
  amount?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const v = useLoop(duration);
  const translateY = v.interpolate({ inputRange: [0, 1], outputRange: [0, -amount] });
  return <Animated.View style={[style, { transform: [{ translateY }] }]}>{children}</Animated.View>;
}

/** Opacity blink 1 <-> 0.35 ("SCRATCH TO REVEAL"). */
export function BlinkText({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const v = useLoop(900);
  const opacity = v.interpolate({ inputRange: [0, 1], outputRange: [1, 0.35] });
  return <Animated.Text style={[style, { opacity }]}>{children}</Animated.Text>;
}
