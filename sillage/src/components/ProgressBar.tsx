import { View, Text, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { colors, typography, spacing } from '../theme/tokens';

interface Props {
  progress: number; // 0–1
  stage: number;
  total: number;
}

export function ProgressBar({ progress, stage, total }: Props) {
  const animatedStyle = useAnimatedStyle(() => ({
    width: `${withTiming(progress * 100, { duration: 400 })}%` as any,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, animatedStyle]} />
      </View>
      <Text style={styles.label}>Stage {stage} of {total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  track: {
    height: 2,
    backgroundColor: colors.bg.elevated,
    borderRadius: 1,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.gold.primary,
    borderRadius: 1,
  },
  label: {
    fontFamily: typography.body,
    fontSize: 11,
    color: colors.text.secondary,
    letterSpacing: 2,
    textTransform: 'uppercase',
    textAlign: 'right',
  },
});
