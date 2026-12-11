export type MealSummary = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
};

export type MealDetail = MealSummary & {
  strInstructions: string;
  ingredients: { name: string; measure: string }[];
};

export type MealCategory = {
  idCategory: string;
  strCategory: string;
};
