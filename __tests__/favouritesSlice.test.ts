import {
  favouritesReducer,
  toggleFavourite,
} from '@/features/favourites/redux/favouritesSlice';

const sample = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken',
  strMealThumb: 'https://img.test/1.jpg',
};

describe('favouritesSlice', () => {
  it('adds and removes a meal on toggle', () => {
    const added = favouritesReducer(undefined, toggleFavourite(sample));
    expect(added.items).toHaveLength(1);
    expect(added.items[0].idMeal).toBe('52772');

    const removed = favouritesReducer(added, toggleFavourite(sample));
    expect(removed.items).toHaveLength(0);
  });
});
