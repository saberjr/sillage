import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScoredFragrance } from '../quiz/scorer';
import { NoteChip } from './NoteChip';
import { colors, typography, spacing, radius } from '../theme/tokens';

interface Props {
  fragrance: ScoredFragrance;
  rank: number;
  delay?: number;
}

const GENDER_OCCASION: Record<string, string> = {
  men: 'Masculine',
  women: 'Feminine',
  unisex: 'Unisex',
};

function deriveOccasion(f: ScoredFragrance): string {
  return GENDER_OCCASION[f.gender] ?? 'Versatile';
}

function deriveReason(f: ScoredFragrance): string {
  const accords = [f.accord1, f.accord2, f.accord3].filter(Boolean).join(', ');
  return accords
    ? `A ${accords} signature that matches your scent profile.`
    : 'A curated match for your profile.';
}

function formatName(name: string): string {
  return name
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function formatBrand(brand: string): string {
  return brand
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function PerfumeCard({ fragrance: f, rank, delay = 0 }: Props) {
  const accords = [f.accord1, f.accord2, f.accord3, f.accord4, f.accord5].filter(Boolean);

  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()} style={styles.card}>
      {/* Rank badge */}
      <View style={styles.rankBadge}>
        <Text style={styles.rankText}>#{rank}</Text>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.name}>{formatName(f.name)}</Text>
          <Text style={styles.brand}>{formatBrand(f.brand)}</Text>
        </View>
        <View style={styles.matchWrap}>
          <Text style={styles.matchPercent}>{f.matchPercent}%</Text>
          <Text style={styles.matchLabel}>match</Text>
        </View>
      </View>

      {/* Reason */}
      <Text style={styles.reason}>{deriveReason(f)}</Text>

      {/* Occasion badge */}
      <View style={styles.occasionBadge}>
        <Text style={styles.occasionText}>{deriveOccasion(f)}</Text>
      </View>

      {/* Accord chips */}
      {accords.length > 0 && (
        <View style={styles.chips}>
          {accords.map((a) => (
            <NoteChip key={a} note={a} variant="accord" />
          ))}
        </View>
      )}

      {/* Rating */}
      {f.rating > 0 && (
        <Text style={styles.rating}>
          ★ {f.rating.toFixed(2)} · {f.count.toLocaleString()} reviews
        </Text>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bg.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.bg.elevated,
    padding: spacing.lg,
    gap: spacing.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  rankBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.gold.primary,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderBottomLeftRadius: radius.sm,
  },
  rankText: {
    fontFamily: typography.bodyBold,
    fontSize: 12,
    color: colors.bg.primary,
    letterSpacing: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingRight: 40,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontFamily: typography.heading,
    fontSize: 22,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  brand: {
    fontFamily: typography.body,
    fontSize: 13,
    color: colors.text.secondary,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  matchWrap: {
    alignItems: 'center',
  },
  matchPercent: {
    fontFamily: typography.headingBold,
    fontSize: 26,
    color: colors.gold.primary,
  },
  matchLabel: {
    fontFamily: typography.body,
    fontSize: 10,
    color: colors.text.secondary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  reason: {
    fontFamily: typography.body,
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  occasionBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.gold.primary,
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
  },
  occasionText: {
    fontFamily: typography.body,
    fontSize: 11,
    color: colors.gold.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  rating: {
    fontFamily: typography.body,
    fontSize: 11,
    color: colors.text.secondary,
    letterSpacing: 0.5,
    marginTop: spacing.xs,
  },
});
