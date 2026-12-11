import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';
import { getErrorMessage } from '@/api/constants';
import { ErrorState } from '@/components/ErrorState';
import { LoadingScreen } from '@/components/LoadingScreen';
import { selectIsFavourite } from '@/features/favourites/redux/favouritesSelectors';
import { favouritesSagaActions } from '@/features/favourites/saga/favouritesSaga';
import type { HomeStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme/tokens';
import { useGetMealByIdQuery } from '../api/recipes.api';

type Props = NativeStackScreenProps<HomeStackParamList, 'RecipeDetail'>;

export function RecipeDetailScreen({ route }: Props) {
  const { mealId } = route.params;
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const {
    data: meal,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetMealByIdQuery(mealId);
  const isFavourite = useAppSelector(s => selectIsFavourite(s, mealId));

  if (isLoading) return <LoadingScreen label="Loading recipe..." />;
  if (isError || !meal) {
    return (
      <ErrorState message={getErrorMessage(error)} onRetry={refetch} />
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.hero} />
      <View style={styles.headerRow}>
        <View style={styles.titleWrap}>
          <Text style={[styles.title, { color: colors.text }]}>
            {meal.strMeal}
          </Text>
          <Text style={[styles.meta, { color: colors.textMuted }]}>
            {[meal.strCategory, meal.strArea].filter(Boolean).join(' · ')}
          </Text>
        </View>
        <Pressable
          onPress={() => dispatch(favouritesSagaActions.toggle(meal))}
          accessibilityRole="button"
          accessibilityLabel="Toggle favourite"
          style={[styles.favBtn, { backgroundColor: colors.surfaceMuted }]}>
          <Feather
            name="heart"
            size={22}
            color={isFavourite ? colors.primary : colors.textMuted}
          />
        </Pressable>
      </View>

      <Text style={[styles.section, { color: colors.text }]}>Ingredients</Text>
      {meal.ingredients.map((ing, idx) => (
        <Text
          key={`${ing.name}-${idx}`}
          style={[styles.body, { color: colors.textMuted }]}>
          • {ing.measure ? `${ing.measure} ` : ''}
          {ing.name}
        </Text>
      ))}

      <Text style={[styles.section, { color: colors.text }]}>Instructions</Text>
      <Text style={[styles.body, { color: colors.text }]}>
        {meal.strInstructions}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.sm, paddingBottom: spacing.xl },
  hero: { width: '100%', height: 220, borderRadius: 14 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  titleWrap: { flex: 1 },
  title: { ...typography.title },
  meta: { ...typography.caption },
  favBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { ...typography.heading, marginTop: spacing.md },
  body: { ...typography.body, lineHeight: 22 },
});
