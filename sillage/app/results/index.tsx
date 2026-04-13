import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useQuizStore } from '../../src/quiz/store';
import { PerfumeCard } from '../../src/components/PerfumeCard';
import { colors, typography, spacing } from '../../src/theme/tokens';

export default function ResultsScreen() {
  const results = useQuizStore((s) => s.results);
  const reset = useQuizStore((s) => s.reset);

  function handleRestart() {
    reset();
    router.replace('/');
  }

  if (results.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.emptyText}>No results yet.</Text>
        <TouchableOpacity style={styles.restartBtn} onPress={handleRestart}>
          <Text style={styles.restartText}>Start Over</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <Text style={styles.headerLabel}>Your Sillage</Text>
        <Text style={styles.headerTitle}>Curated for You</Text>
        <View style={styles.divider} />
        <Text style={styles.headerSub}>
          {results.length} fragrances matched your scent profile
        </Text>
      </Animated.View>

      {/* Cards */}
      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {results.map((f, i) => (
          <PerfumeCard key={f.id} fragrance={f} rank={i + 1} delay={i * 100} />
        ))}

        {/* Restart */}
        <TouchableOpacity style={styles.restartBtn} activeOpacity={0.8} onPress={handleRestart}>
          <Text style={styles.restartText}>Retake the Quiz</Text>
        </TouchableOpacity>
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
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  headerLabel: {
    fontFamily: typography.body,
    fontSize: 11,
    color: colors.gold.primary,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  headerTitle: {
    fontFamily: typography.heading,
    fontSize: 36,
    color: colors.cream,
    letterSpacing: 1,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: colors.gold.primary,
    marginVertical: spacing.md,
    opacity: 0.7,
  },
  headerSub: {
    fontFamily: typography.body,
    fontSize: 13,
    color: colors.text.secondary,
    letterSpacing: 0.5,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl + spacing.lg,
    gap: spacing.md,
  },
  emptyText: {
    fontFamily: typography.heading,
    fontSize: 22,
    color: colors.text.secondary,
    marginBottom: spacing.lg,
  },
  restartBtn: {
    borderWidth: 1,
    borderColor: colors.gold.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: spacing.md,
  },
  restartText: {
    fontFamily: typography.body,
    fontSize: 13,
    color: colors.gold.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
});
