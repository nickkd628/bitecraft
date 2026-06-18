import React, { useState } from "react";
import { searchMeals } from "../api/spoon";
import mealImages from "../imageJS/mealImages.js";

const MealPage = () => {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  const [flippedMealIds, setFlippedMealIds] = useState({});

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const results = await searchMeals(query);
      setMeals(results);
      setFlippedMealIds({});
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const toggleFlip = (id) => {
    setFlippedMealIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="meal-page">
      <h1 className="meal-title">Meals Menu</h1>
      <p className="meal-subtitle">
        Discover our delicious meals, crafted to satisfy every craving.
      </p>

      <div className="search-row">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search for a meal..."
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button">
          Search
        </button>
      </div>

      {loading && <p className="status-text">Loading meals...</p>}
      {error && <p className="error-text">{error}</p>}

      {searched && !loading && meals.length === 0 && !error && (
        <p className="status-text">No meals found. Try a different search.</p>
      )}

      {meals.length > 0 && (
        <ul className="meal-grid">
          {meals.map((meal) => (
            <li key={meal.id} className="flip-wrapper">
              <button
                type="button"
                className="flip-card-button"
                onClick={() => toggleFlip(meal.id)}
                aria-pressed={!!flippedMealIds[meal.id]}
              >
                <div
                  className={`flip-card ${
                    flippedMealIds[meal.id] ? "flipped" : ""
                  }`}
                >
                  <div className="flip-face flip-front">
                    {meal.image && (
                      <img
                        src={meal.image}
                        alt={meal.title}
                        className="meal-card-image"
                      />
                    )}
                    <div className="meal-card-content">
                      <div className="meal-card-main">
                        <h2 className="meal-card-title">{meal.title}</h2>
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
                      </div>
                      <p className="flip-hint">Click to flip</p>
                    </div>
                  </div>

                  <div className="flip-face flip-back">
                    <div className="meal-card-content back-content">
                      <div className="meal-card-main">
                        <h2 className="meal-card-title">Ingredients</h2>
                        {meal.ingredients?.length > 0 ? (
                          <div className="ingredients-list">
                            {meal.ingredients.map((ingredient, index) => (
                              <p key={index} className="meal-card-text">
                                {ingredient}
                              </p>
                            ))}
                          </div>
                        ) : (
                          <p className="meal-card-text">No ingredients listed.</p>
                        )}
                      </div>
                      <p className="flip-hint">Click to flip</p>
                    </div>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!searched && (
        <div className="default-categories">
          <div className="default-card">
            <img
              src={mealImages.bfastImg}
              alt="Breakfast Specials"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Breakfast Specials</h3>
              <p>Start your day with something delicious.</p>
            </div>
          </div>

          <div className="default-card">
            <img
              src={mealImages.lunchcomboImg}
              alt="Lunch Combos"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Lunch Combos</h3>
              <p>Quick and tasty meals for midday cravings.</p>
            </div>
          </div>

          <div className="default-card">
            <img
              src={mealImages.dinnerImg}
              alt="Dinner Favorites"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Dinner Favorites</h3>
              <p>Comfort meals perfect for the evening.</p>
            </div>
          </div>

          <div className="default-card">
            <img
              src={mealImages.vegandImg}
              alt="Vegan & Vegetarian Options"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Vegan & Vegetarian Options</h3>
              <p>Fresh plant-based meals for everyone.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MealPage;