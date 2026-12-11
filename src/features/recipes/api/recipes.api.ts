import { baseApi } from '@/api/baseApi';
import type { MealCategory, MealDetail, MealSummary } from '../types';

type RawMeal = Record<string, string | null> & {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
};

function mapMealDetail(raw: RawMeal): MealDetail {
  const ingredients: { name: string; measure: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = raw[`strIngredient${i}`]?.trim();
    const measure = raw[`strMeasure${i}`]?.trim() ?? '';
    if (name) ingredients.push({ name, measure });
  }
  return {
    idMeal: raw.idMeal,
    strMeal: raw.strMeal,
    strMealThumb: raw.strMealThumb,
    strCategory: raw.strCategory ?? undefined,
    strArea: raw.strArea ?? undefined,
    strInstructions: raw.strInstructions ?? '',
    ingredients,
  };
}

export const recipesApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getCategories: build.query<MealCategory[], void>({
      query: () => '/categories.php',
      transformResponse: (res: { categories: MealCategory[] | null }) =>
        res.categories ?? [],
    }),
    getMealsByCategory: build.query<MealSummary[], string>({
      query: category => `/filter.php?c=${encodeURIComponent(category)}`,
      transformResponse: (res: { meals: MealSummary[] | null }) =>
        res.meals ?? [],
    }),
    searchMeals: build.query<MealSummary[], string>({
      query: q => `/search.php?s=${encodeURIComponent(q)}`,
      transformResponse: (res: { meals: MealSummary[] | null }) =>
        res.meals ?? [],
    }),
    getMealById: build.query<MealDetail | null, string>({
      query: id => `/lookup.php?i=${encodeURIComponent(id)}`,
      transformResponse: (res: { meals: RawMeal[] | null }) =>
        res.meals?.[0] ? mapMealDetail(res.meals[0]) : null,
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetMealsByCategoryQuery,
  useSearchMealsQuery,
  useGetMealByIdQuery,
} = recipesApi;
