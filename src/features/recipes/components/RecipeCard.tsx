import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme/tokens';
import type { MealSummary } from '../types';

type RecipeCardProps = {
  meal: MealSummary;
  isFavourite: boolean;
  onPress: (mealId: string) => void;
  onToggleFavourite: (meal: MealSummary) => void;
};

export const RecipeCard = React.memo(function RecipeCardComponent({
  meal,
  isFavourite,
  onPress,
  onToggleFavourite,
}: RecipeCardProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={() => onPress(meal.idMeal)}
      accessibilityRole="button"
      accessibilityLabel={`Open recipe ${meal.strMeal}`}
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {meal.strMeal}
        </Text>
        <Text style={[styles.meta, { color: colors.textMuted }]}>
          {[meal.strCategory, meal.strArea].filter(Boolean).join(' · ') ||
            'Recipe'}
        </Text>
      </View>
      <Pressable
        onPress={() => onToggleFavourite(meal)}
        accessibilityRole="button"
        accessibilityLabel={
          isFavourite
            ? `Remove ${meal.strMeal} from favourites`
            : `Save ${meal.strMeal} to favourites`
        }
        accessibilityState={{ selected: isFavourite }}
        hitSlop={8}
        style={styles.favButton}>
        <Feather
          name="heart"
          size={22}
          color={isFavourite ? colors.primary : colors.textMuted}
        />
      </Pressable>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  image: { width: 72, height: 72, borderRadius: 10 },
  info: { flex: 1, gap: spacing.xs },
  title: { ...typography.heading, fontSize: 16 },
  meta: { ...typography.caption },
  favButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
