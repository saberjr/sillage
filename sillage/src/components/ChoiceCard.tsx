import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors, typography, spacing, radius } from '../theme/tokens';
import { QuizChoice } from '../quiz/questions';

interface Props {
  choice: QuizChoice;
  onPress: (choice: QuizChoice) => void;
  selected?: boolean;
}

export function ChoiceCard({ choice, onPress, selected }: Props) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  function handlePress() {
    scale.value = withSequence(
      withTiming(0.97, { duration: 80 }),
      withTiming(1, { duration: 120 })
    );
    onPress(choice);
  }

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        style={[styles.card, selected && styles.cardSelected]}
        onPress={handlePress}
        activeOpacity={0.85}
      >
        <View style={styles.emojiWrap}>
          <Text style={styles.emoji}>{choice.emoji}</Text>
        </View>
        <Text style={[styles.label, selected && styles.labelSelected]}>{choice.label}</Text>
        {selected && <View style={styles.selectedDot} />}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.bg.elevated,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 60,
    gap: spacing.md,
  },
  cardSelected: {
    borderColor: colors.gold.primary,
    backgroundColor: `${colors.gold.primary}18`,
  },
  emojiWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.bg.elevated,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 18,
  },
  label: {
    flex: 1,
    fontFamily: typography.body,
    fontSize: 15,
    color: colors.text.primary,
    letterSpacing: 0.3,
  },
  labelSelected: {
    color: colors.gold.light,
  },
  selectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gold.primary,
  },
});
