

import { SPOONACULAR_API_KEY } from "./config";

export const searchMeals = async (query) => {
  const res = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?query=${encodeURIComponent(query)}&number=12&addRecipeInformation=true&apiKey=${SPOONACULAR_API_KEY}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch meals");
  }

  const data = await res.json();
  const results = data.results ?? [];

  const mealsWithIngredients = await Promise.all(
    results.map(async (meal) => {
      try {
        const infoRes = await fetch(
          `https://api.spoonacular.com/recipes/${meal.id}/information?includeNutrition=false&apiKey=${SPOONACULAR_API_KEY}`
        );

        if (!infoRes.ok) {
          return {
            id: meal.id,
            title: meal.title,
            image: meal.image,
            cuisines: meal.cuisines || [],
            readyInMinutes: meal.readyInMinutes,
            ingredients: [],
          };
        }

        const info = await infoRes.json();

        return {
          id: meal.id,
          title: meal.title,
          image: meal.image,
          cuisines: meal.cuisines || [],
          readyInMinutes: meal.readyInMinutes,
          ingredients: info.extendedIngredients?.map((item) => item.original) || [],
        };
      } catch {
        return {
          id: meal.id,
          title: meal.title,
          image: meal.image,
          cuisines: meal.cuisines || [],
          readyInMinutes: meal.readyInMinutes,
          ingredients: [],
        };
      }
    })
  );

  return mealsWithIngredients;
};