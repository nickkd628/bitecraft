import { SPOONACULAR_API_KEY } from "./config";

export const rndFood = async () => {
  const randomRes = await fetch(
    `https://api.spoonacular.com/recipes/random?number=1&apiKey=${SPOONACULAR_API_KEY}`
  );
  const randomData = await randomRes.json();

  const recipe = randomData.recipes?.[0];
  if (!recipe) return [];

  const infoRes = await fetch(
    `https://api.spoonacular.com/recipes/${recipe.id}/information?includeNutrition=true&apiKey=${SPOONACULAR_API_KEY}`
  );
  const infoData = await infoRes.json();

  return [infoData];
};