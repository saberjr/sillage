import { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated as RNAnimated,
} from 'react-native';
import { router } from 'expo-router';
import { useQuiz } from '../../src/hooks/useQuiz';
import { ChoiceCard } from '../../src/components/ChoiceCard';
import { ProgressBar } from '../../src/components/ProgressBar';
import { QuizChoice, TOTAL_STAGES } from '../../src/quiz/questions';
import { colors, typography, spacing } from '../../src/theme/tokens';

export default function QuizScreen() {
  const { currentQuestion, progress, isComplete, isLoading, advance, back, canGoBack } = useQuiz();
  const fadeAnim = useRef(new RNAnimated.Value(1)).current;
  const slideAnim = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    if (isComplete) {
      router.replace('/results');
    }
  }, [isComplete]);

  // Animate question transition
  useEffect(() => {
    RNAnimated.parallel([
      RNAnimated.timing(fadeAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
      RNAnimated.timing(slideAnim, { toValue: -20, duration: 100, useNativeDriver: true }),
    ]).start(() => {
      slideAnim.setValue(20);
      RNAnimated.parallel([
        RNAnimated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
        RNAnimated.timing(slideAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
    });
  }, [currentQuestion?.id]);

  async function handleChoice(choice: QuizChoice) {
    if (!currentQuestion) return;
    await advance(choice);
  }

  if (!currentQuestion || isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.loadingText}>
          {isLoading ? 'Finding your perfect scent…' : 'Loading…'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        {canGoBack ? (
          <TouchableOpacity style={styles.backBtn} onPress={back}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        )}
        <View style={styles.progressWrap}>
          <ProgressBar progress={progress} stage={currentQuestion.stage} total={TOTAL_STAGES} />
        </View>
      </View>

      {/* Question */}
      <RNAnimated.View
        style={[styles.questionWrap, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
      >
        <Text style={styles.stageLabel}>Stage {currentQuestion.stage}</Text>
        <Text style={styles.prompt}>{currentQuestion.prompt}</Text>
      </RNAnimated.View>

      {/* Choices */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.choiceList}
        showsVerticalScrollIndicator={false}
      >
        {currentQuestion.choices.map((choice, i) => (
          <ChoiceCard key={i} choice={choice} onPress={handleChoice} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
    paddingTop: 60,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: colors.gold.primary,
    fontSize: 22,
  },
  progressWrap: {
    flex: 1,
  },
  questionWrap: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  stageLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: colors.gold.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  prompt: {
    fontFamily: 'CormorantGaramond-Regular',
    fontSize: 28,
    color: colors.cream,
    lineHeight: 38,
    letterSpacing: 0.3,
  },
  scroll: {
    flex: 1,
  },
  choiceList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  loadingText: {
    fontFamily: 'CormorantGaramond-Regular',
    fontSize: 20,
    color: colors.text.secondary,
    letterSpacing: 1,
  },
});
