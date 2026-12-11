import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';
import { getErrorMessage } from '@/api/constants';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { LoadingScreen } from '@/components/LoadingScreen';
import { selectFavourites } from '@/features/favourites/redux/favouritesSelectors';
import { favouritesSagaActions } from '@/features/favourites/saga/favouritesSaga';
import type { HomeStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme/tokens';
import {
  useGetCategoriesQuery,
  useGetMealsByCategoryQuery,
  useSearchMealsQuery,
} from '../api/recipes.api';
import { RecipeCard } from '../components/RecipeCard';
import { useDebounce } from '../hooks/useDebounce';
import type { MealSummary } from '../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);
  const favourites = useAppSelector(selectFavourites);

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const debouncedQuery = useDebounce(query.trim(), 350);

  const { data: categories = [] } = useGetCategoriesQuery();
  const isSearching = debouncedQuery.length > 0 || selectedCategory === 'All';

  const searchRes = useSearchMealsQuery(debouncedQuery, { skip: !isSearching });
  const catRes = useGetMealsByCategoryQuery(selectedCategory, {
    skip: isSearching,
  });

  const active = isSearching ? searchRes : catRes;

  const visibleMeals = useMemo(() => {
    const list = active.data ?? [];
    if (debouncedQuery && selectedCategory !== 'All') {
      return list.filter(m => m.strCategory === selectedCategory);
    }
    return list;
  }, [active.data, debouncedQuery, selectedCategory]);

  const favIds = useMemo(
    () => new Set(favourites.map(f => f.idMeal)),
    [favourites],
  );

  const openDetails = useCallback(
    (mealId: string) => navigation.navigate('RecipeDetail', { mealId }),
    [navigation],
  );
  const handleToggleFav = useCallback(
    (meal: MealSummary) => dispatch(favouritesSagaActions.toggle(meal)),
    [dispatch],
  );

  const renderItem = useCallback(
    ({ item }: { item: MealSummary }) => (
      <RecipeCard
        meal={item}
        isFavourite={favIds.has(item.idMeal)}
        onPress={openDetails}
        onToggleFavourite={handleToggleFav}
      />
    ),
    [favIds, openDetails, handleToggleFav],
  );

  if (active.isLoading) return <LoadingScreen label="Loading recipes..." />;
  if (active.isError && !active.data) {
    return (
      <ErrorState
        message={getErrorMessage(active.error)}
        onRetry={active.refetch}
      />
    );
  }

  const chipNames = ['All', ...categories.slice(0, 8).map(c => c.strCategory)];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.greeting, { color: colors.text }]}>
        Hello, {user?.firstName ?? user?.username ?? 'Chef'}
      </Text>

      <View
        style={[
          styles.searchBox,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}>
        <Feather name="search" size={18} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search recipes..."
          placeholderTextColor={colors.textMuted}
          style={[styles.searchInput, { color: colors.text }]}
        />
        {query ? (
          <Pressable
            onPress={() => setQuery('')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Clear search">
            <Feather name="x" size={18} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}>
        {chipNames.map(cat => {
          const selected = cat === selectedCategory;
          return (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={[
                styles.chip,
                {
                  backgroundColor: selected
                    ? colors.primary
                    : colors.surfaceMuted,
                },
              ]}>
              <Text
                style={[
                  styles.chipLabel,
                  { color: selected ? colors.primaryText : colors.text },
                ]}>
                {cat}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList
        data={visibleMeals}
        keyExtractor={item => item.idMeal}
        renderItem={renderItem}
        refreshing={active.isFetching && !active.isLoading}
        onRefresh={active.refetch}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            title="No recipes match"
            subtitle="Try another keyword or clear the category filter."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.md, paddingTop: spacing.md },
  greeting: { ...typography.title, marginBottom: spacing.sm },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    minHeight: 48,
    gap: spacing.sm,
  },
  searchInput: { flex: 1, ...typography.body },
  chips: { paddingVertical: spacing.sm, gap: spacing.sm },
  chip: {
    minHeight: 38,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    justifyContent: 'center',
  },
  chipLabel: { fontWeight: '600' },
  list: { paddingBottom: spacing.xl, flexGrow: 1 },
});
