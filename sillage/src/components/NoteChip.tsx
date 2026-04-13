import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '../theme/tokens';

interface Props {
  note: string;
  variant?: 'top' | 'mid' | 'base' | 'accord';
}

const VARIANT_COLORS: Record<string, string> = {
  top: '#7EB8B8',
  mid: '#C9A84C',
  base: '#9B6B5A',
  accord: colors.text.secondary,
};

export function NoteChip({ note, variant = 'accord' }: Props) {
  const bg = VARIANT_COLORS[variant];
  return (
    <View style={[styles.chip, { borderColor: bg }]}>
      <Text style={[styles.text, { color: bg }]}>{note}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs / 2,
    paddingHorizontal: spacing.sm,
  },
  text: {
    fontFamily: typography.body,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'capitalize',
  },
});
