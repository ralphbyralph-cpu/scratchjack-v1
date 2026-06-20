import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode, useMemo, useRef, useState } from 'react';
import { LayoutChangeEvent, PanResponder, StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient as SvgLinearGradient,
  Mask,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

import { fonts } from '@/theme/tokens';

const BRUSH = 42; // generous brush so the scratch feels effortless
const REVEAL_AT = 0.35; // fraction of the panel cleared before auto-completing
const CELL = 16; // coverage-estimation grid resolution
const MIN_STEP = 12; // min distance between recorded scratch points

type Point = { x: number; y: number };

/**
 * Scratch-to-reveal foil over the Top Bet panel.
 *
 * Native equivalent of the prototype's HTML canvas `destination-out` erase: a
 * react-native-svg luminance mask (white = foil visible, black circles = erased)
 * lets the reward content show through. Coverage is estimated on a grid; at
 * ~35% cleared it auto-completes. Works in Expo Go (no custom native module).
 */
export function ScratchCard({
  revealed,
  onReveal,
  children,
}: {
  revealed: boolean;
  onReveal: () => void;
  children: ReactNode;
}) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [points, setPoints] = useState<Point[]>([]);

  const covered = useRef<Set<number>>(new Set());
  const lastPoint = useRef<Point | null>(null);
  const doneRef = useRef(revealed);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== size.w || height !== size.h) setSize({ w: width, h: height });
  };

  const addPoint = (x: number, y: number) => {
    if (doneRef.current || size.w === 0) return;
    const last = lastPoint.current;
    if (last && Math.hypot(x - last.x, y - last.y) < MIN_STEP) return;
    lastPoint.current = { x, y };
    setPoints((prev) => [...prev, { x, y }]);

    // Mark covered grid cells within the brush radius.
    const cols = Math.max(1, Math.ceil(size.w / CELL));
    const rows = Math.max(1, Math.ceil(size.h / CELL));
    const r = BRUSH;
    for (let cx = Math.floor((x - r) / CELL); cx <= Math.ceil((x + r) / CELL); cx++) {
      for (let cy = Math.floor((y - r) / CELL); cy <= Math.ceil((y + r) / CELL); cy++) {
        if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) continue;
        const px = cx * CELL + CELL / 2;
        const py = cy * CELL + CELL / 2;
        if (Math.hypot(px - x, py - y) <= r) covered.current.add(cy * cols + cx);
      }
    }
    const total = cols * rows;
    if (covered.current.size / total >= REVEAL_AT) {
      doneRef.current = true;
      onReveal();
    }
  };

  // Keep the (stable) PanResponder pointed at the LATEST addPoint, so its handlers
  // read the current layout size instead of the stale first-render closure (where
  // size was {0,0} and every point was dropped). Termination/capture options stop
  // the parent ScrollView from stealing the drag mid-scratch.
  const addPointRef = useRef(addPoint);
  addPointRef.current = addPoint;

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onStartShouldSetPanResponderCapture: () => true,
      onMoveShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponderCapture: () => true,
      onPanResponderTerminationRequest: () => false,
      onShouldBlockNativeResponder: () => true,
      onPanResponderGrant: (e) => addPointRef.current(e.nativeEvent.locationX, e.nativeEvent.locationY),
      onPanResponderMove: (e) => addPointRef.current(e.nativeEvent.locationX, e.nativeEvent.locationY),
    }),
  ).current;

  // Sparkle dots baked into the foil (matches the prototype's 90 dots).
  const sparkles = useMemo(
    () =>
      Array.from({ length: 70 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 3 + 1,
      })),
    [],
  );

  const showFoil = !revealed && !doneRef.current && size.w > 0;

  return (
    <View style={styles.panel} onLayout={onLayout}>
      <LinearGradient
        colors={['#0c3322', '#06231a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {/* Reward content (revealed underneath the foil) */}
      <View style={styles.content}>{children}</View>

      {/* Foil overlay */}
      {showFoil && (
        <>
          <Svg
            width={size.w}
            height={size.h}
            style={StyleSheet.absoluteFill}
            pointerEvents="none">
            <Defs>
              <SvgLinearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor="#caa23a" />
                <Stop offset="0.45" stopColor="#f6d873" />
                <Stop offset="0.55" stopColor="#fff0b8" />
                <Stop offset="1" stopColor="#b8862a" />
              </SvgLinearGradient>
              <Mask id="scratch">
                <Rect x="0" y="0" width={size.w} height={size.h} fill="white" />
                {points.map((p, i) => (
                  <Circle key={i} cx={p.x} cy={p.y} r={BRUSH} fill="black" />
                ))}
              </Mask>
            </Defs>
            <G mask="url(#scratch)">
              <Rect x="0" y="0" width={size.w} height={size.h} fill="url(#foil)" />
              {sparkles.map((s, i) => (
                <Circle
                  key={i}
                  cx={s.x * size.w}
                  cy={s.y * size.h}
                  r={s.r}
                  fill="rgba(0,0,0,0.10)"
                />
              ))}
              <SvgText
                x={size.w / 2}
                y={size.h / 2 - 8}
                fill="rgba(60,30,0,0.5)"
                fontFamily={fonts.monoBold}
                fontSize={22}
                fontWeight="bold"
                textAnchor="middle">
                SCRATCH HERE
              </SvgText>
              <SvgText
                x={size.w / 2}
                y={size.h / 2 + 24}
                fill="rgba(60,30,0,0.45)"
                fontFamily={fonts.mono}
                fontSize={13}
                textAnchor="middle">
                ★ reveal the top bet ★
              </SvgText>
            </G>
          </Svg>
          <View style={StyleSheet.absoluteFill} {...responder.panHandlers} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'relative',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,200,61,0.5)',
    minHeight: 164,
    shadowColor: '#FFC83D',
    shadowOpacity: 0.25,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
  content: { padding: 18, paddingHorizontal: 20, flex: 1, justifyContent: 'center', minHeight: 164 },
});
