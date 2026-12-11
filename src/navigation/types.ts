export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  RecipeDetail: { mealId: string };
};

export type BottomTabParamList = {
  HomeTab: undefined;
  FavouritesTab: undefined;
  ProfileTab: undefined;
};
