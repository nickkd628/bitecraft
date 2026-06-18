import React, { useState } from "react";
import { searchMeals } from "../api/spoon";
import { searchDrinks } from "../api/drinks";
import { rndFood } from "../api/randomFood";
// import "./MealAndDrinkPage.css";

const cuisineToDrink = {
  italian: "aperol spritz",
  mexican: "margarita",
  american: "old fashioned",
  asian: "sake",
  chinese: "sake",
  japanese: "sake",
  mediterranean: "mojito",
  french: "kir royale",
  indian: "mango lassi",
  spanish: "sangria",
  greek: "ouzo",
  thai: "mojito",
};

const MealAndDrinkPage = () => {
  const [mealQuery, setMealQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [mealLoading, setMealLoading] = useState(false);
  const [mealError, setMealError] = useState(null);
  const [mealSearched, setMealSearched] = useState(false);
  const [drinkLoading, setDrinkLoading] = useState(false);
  const [pairedDrink, setPairedDrink] = useState(null);
  const [flippedMealId, setFlippedMealId] = useState(null);
  const [flippedDrink, setFlippedDrink] = useState(false);

  const getDrinkForMeal = async (meal) => {
    const cuisine = meal.cuisines?.[0]?.toLowerCase();
    const title = meal.title?.toLowerCase() || "";

    let drinkQuery = cuisineToDrink[cuisine];

    if (!drinkQuery) {
      if (title.includes("pasta") || title.includes("pizza")) drinkQuery = "aperol spritz";
      else if (title.includes("taco") || title.includes("burrito")) drinkQuery = "margarita";
      else if (title.includes("burger") || title.includes("bbq")) drinkQuery = "old fashioned";
      else if (title.includes("sushi") || title.includes("ramen")) drinkQuery = "sake";
      else if (title.includes("curry") || title.includes("tikka")) drinkQuery = "mango lassi";
      else drinkQuery = "cocktail";
    }

    setDrinkLoading(true);
    setFlippedDrink(false);

    try {
      const drinkResults = await searchDrinks(drinkQuery);
      if (drinkResults.length > 0) setPairedDrink(drinkResults[0]);
    } finally {
      setDrinkLoading(false);
    }
  };

  const handleMealSearch = async () => {
    if (!mealQuery.trim()) return;

    setMealLoading(true);
    setMealError(null);
    setMealSearched(true);
    setPairedDrink(null);
    setFlippedMealId(null);
    setFlippedDrink(false);

    try {
      const results = await searchMeals(mealQuery);
      setMeals(results);
      if (results.length > 0) {
        await getDrinkForMeal(results[0]);
      }
    } catch {
      setMealError("Something went wrong. Please try again.");
    } finally {
      setMealLoading(false);
    }
  };

  const handleRandom = async () => {
    setMealLoading(true);
    setMealSearched(true);
    setMealError(null);
    setMealQuery("");
    setPairedDrink(null);
    setFlippedMealId(null);
    setFlippedDrink(false);

    try {
      const results = await rndFood();
      setMeals(results);
      if (results.length > 0) {
        await getDrinkForMeal(results[0]);
      }
    } catch {
      setMealError("Something went wrong. Please try again.");
    } finally {
      setMealLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleMealSearch();
  };

  const handleMealCardClick = async (meal) => {
    const next = flippedMealId === meal.id ? null : meal.id;
    setFlippedMealId(next);
    if (next === meal.id) await getDrinkForMeal(meal);
  };

  const handleDrinkCardClick = () => {
    setFlippedDrink((prev) => !prev);
  };

  const getDrinkIngredients = (drink) => {
    if (!drink) return [];
    const items = [];
    for (let i = 1; i <= 15; i++) {
      const ingredient = drink[`strIngredient${i}`];
      const measure = drink[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        items.push(`${measure ? measure.trim() + " " : ""}${ingredient.trim()}`);
      }
    }
    return items;
  };

  const getMealIngredients = (meal) => {
    return meal?.extendedIngredients?.map((item) => item.original) || [];
  };

  const getCalories = (meal) => {
    return (
      meal?.nutrition?.nutrients?.find((item) => item.name === "Calories")
        ?.amount || "N/A"
    );
  };

  return (
    <section className="meal-page">
      <h1 className="meal-title">Meals & Drinks</h1>
      <p className="meal-subtitle">
        Enjoy a full meal paired with your favorite drink! Perfect combinations
        to satisfy your taste buds.
      </p>

      <div className="search-row">
        <input
          type="text"
          value={mealQuery}
          onChange={(e) => setMealQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search for a meal to get a drink pairing..."
          className="search-input"
        />
        <button onClick={handleMealSearch} className="search-button">
          Search
        </button>
      </div>

      <div className={`surprise-wrap ${mealQuery.length > 0 ? "hidden" : ""}`}>
        <button onClick={handleRandom} className="surprise-button">
          🎲 Surprise Me!
        </button>
      </div>

      {mealLoading && <p className="status-text">Loading...</p>}
      {mealError && <p className="error-text">{mealError}</p>}

      {mealSearched && !mealLoading && meals.length === 0 && !mealError && (
        <p className="status-text">No meals found. Try a different search.</p>
      )}

      {meals.length > 0 && (
        <div className="results-layout">
          <div className="meals-column">
            <h2 className="section-title meals-title">Meals</h2>

            <ul className="meal-grid">
              {meals.map((meal) => {
                const flipped = flippedMealId === meal.id;
                const mealIngredients = getMealIngredients(meal);
                const calories = getCalories(meal);

                return (
                  <li key={meal.id} className="flip-wrapper">
                    <button
                      type="button"
                      onClick={() => handleMealCardClick(meal)}
                      className="flip-card-button"
                    >
                      <div className={`flip-card ${flipped ? "flipped" : ""}`}>
                        <div className="flip-face flip-front">
                          {meal.image && (
                            <img
                              src={meal.image}
                              alt={meal.title}
                              className="meal-card-image"
                            />
                          )}
                          <div className="meal-card-content">
                            <h3 className="meal-card-title">{meal.title}</h3>
                            {meal.cuisines?.length > 0 && (
                              <p className="meal-card-text">
                                Cuisine: {meal.cuisines.join(", ")}
                              </p>
                            )}
                            {meal.readyInMinutes && (
                              <p className="meal-card-text">
                                Ready in {meal.readyInMinutes} mins
                              </p>
                            )}
                            <p className="flip-hint">Click to flip</p>
                          </div>
                        </div>

                        <div className="flip-face flip-back">
                          <div className="meal-card-content back-content">
                            <h3 className="meal-card-title">{meal.title}</h3>
                            {meal.readyInMinutes && (
                              <p className="meal-card-text">
                                Ready in {meal.readyInMinutes} mins
                              </p>
                            )}
                            <p className="meal-card-text">Calories: {calories}</p>
                            <p className="meal-card-text">Ingredients:</p>

                            <div className="ingredients-list">
                              {mealIngredients.length > 0 ? (
                                mealIngredients.map((item, index) => (
                                  <p key={index} className="meal-card-text">
                                    {item}
                                  </p>
                                ))
                              ) : (
                                <p className="meal-card-text">
                                  No ingredients found.
                                </p>
                              )}
                            </div>

                            <p className="back-note">Click again to flip back.</p>
                          </div>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="drink-column">
            <h2 className="section-title drinks-title">Suggested Drink</h2>

            {drinkLoading && (
              <p className="status-text">Finding a drink pairing...</p>
            )}

            {pairedDrink && (
              <div className="flip-wrapper drink-wrapper">
                <button
                  type="button"
                  onClick={handleDrinkCardClick}
                  className="flip-card-button"
                >
                  <div className={`flip-card ${flippedDrink ? "flipped" : ""}`}>
                    <div className="flip-face flip-front">
                      {pairedDrink.strDrinkThumb && (
                        <img
                          src={pairedDrink.strDrinkThumb}
                          alt={pairedDrink.strDrink}
                          className="drink-card-image"
                        />
                      )}
                      <div className="drink-card-content">
                        <h3 className="drink-card-title">{pairedDrink.strDrink}</h3>
                        {/* {pairedDrink.strCategory && (
                          <p className="drink-card-text">
                            Category: {pairedDrink.strCategory}
                          </p>
                        )} */}
                        {pairedDrink.strAlcoholic && (
                          <p className="drink-card-text">
                            {pairedDrink.strAlcoholic}
                          </p>
                        )}
                        <p className="flip-hint">Click to flip</p>
                      </div>
                    </div>

                    <div className="flip-face flip-back">
                      <div className="drink-card-content back-content">
                        <h3 className="drink-card-title">{pairedDrink.strDrink}</h3>
                        <p className="drink-card-text">Ingredients:</p>

                        <div className="ingredients-list">
                          {getDrinkIngredients(pairedDrink).length > 0 ? (
                            getDrinkIngredients(pairedDrink).map((item, index) => (
                              <p key={index} className="drink-card-text">
                                {item}
                              </p>
                            ))
                          ) : (
                            <p className="drink-card-text">
                              No ingredients found.
                            </p>
                          )}
                        </div>

                        <p className="back-note">Click again to flip back.</p>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            )}

            {!drinkLoading && !pairedDrink && mealSearched && (
              <p className="status-text">No drink pairing found for this meal.</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default MealAndDrinkPage;