import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { EmptyState } from '@/components/EmptyState';
import { RecipeCard } from '@/features/recipes/components/RecipeCard';
import type { MealSummary } from '@/features/recipes/types';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { spacing } from '@/theme/tokens';
import { selectFavourites } from '../redux/favouritesSelectors';
import { favouritesSagaActions } from '../saga/favouritesSaga';

export function FavouritesScreen() {
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const favourites = useAppSelector(selectFavourites);

  const openDetails = useCallback(
    (mealId: string) =>
      navigation.navigate('HomeTab', {
        screen: 'RecipeDetail',
        params: { mealId },
      }),
    [navigation],
  );
  const toggleFav = useCallback(
    (meal: MealSummary) => dispatch(favouritesSagaActions.toggle(meal)),
    [dispatch],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={favourites}
        keyExtractor={item => item.idMeal}
        renderItem={({ item }) => (
          <RecipeCard
            meal={item}
            isFavourite
            onPress={openDetails}
            onToggleFavourite={toggleFav}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title="No favourites yet"
            subtitle="Tap the heart on any recipe to save it here."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md },
  list: { flexGrow: 1 },
});
