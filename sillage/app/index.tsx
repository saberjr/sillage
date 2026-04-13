import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { router } from 'expo-router';
import { colors, typography, spacing } from '../src/theme/tokens';
import { useQuizStore } from '../src/quiz/store';

export default function SplashScreen() {
  const reset = useQuizStore((s) => s.reset);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    reset();
    Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: false }).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.lineTop} />
      <View style={styles.lineBottom} />

      {/* Top spacer */}
      <View style={styles.spacer} />

      {/* Hero text */}
      <View style={styles.hero}>
        <Text style={styles.tagline}>Discover your</Text>
        <Text style={styles.title} adjustsFontSizeToFit numberOfLines={1}>SILLAGE</Text>
        <View style={styles.divider} />
        <Text style={styles.subtitle}>
          A curated journey through{'\n'}scent, mood, and identity.
        </Text>
      </View>

      {/* Bottom spacer */}
      <View style={styles.spacer} />

      {/* CTA fixed at bottom */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => router.push('/quiz')}
        >
          <Text style={styles.buttonText}>Begin the Quiz</Text>
        </TouchableOpacity>
        <Text style={styles.footerNote}>~5 minutes · 15 stages</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  lineTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.gold.primary,
    opacity: 0.4,
  },
  lineBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.gold.primary,
    opacity: 0.4,
  },
  spacer: {
    flex: 1,
  },
  hero: {
    alignItems: 'center',
  },
  tagline: {
    fontFamily: typography.body,
    fontSize: 14,
    color: colors.gold.light,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  title: {
    fontFamily: typography.headingBold,
    fontSize: 64,
    color: colors.cream,
    letterSpacing: 8,
    textTransform: 'uppercase',
    alignSelf: 'stretch',
    textAlign: 'center',
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: colors.gold.primary,
    marginVertical: spacing.lg,
    opacity: 0.8,
  },
  subtitle: {
    fontFamily: typography.body,
    fontSize: 15,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    letterSpacing: 0.5,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: spacing.xl + spacing.lg,
  },
  button: {
    borderWidth: 1,
    borderColor: colors.gold.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 2,
    backgroundColor: 'transparent',
    marginBottom: spacing.sm,
  },
  buttonText: {
    fontFamily: typography.body,
    fontSize: 14,
    color: colors.gold.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  footerNote: {
    fontFamily: typography.body,
    fontSize: 12,
    color: colors.text.secondary,
    letterSpacing: 1,
  },
});
