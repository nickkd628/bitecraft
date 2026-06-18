import React, { useState } from "react";
import { searchDrinks } from "../api/drinks";
import drinkImages from "../imageJS/drinkImages";



const DrinkPage = () => {
  const [query, setQuery] = useState("");
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const results = await searchDrinks(query);
      setDrinks(results);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <section className="drink-page">
      <h1 className="drink-title">Drinks Menu</h1>
      <p className="drink-subtitle">
        Explore our delicious drinks, carefully crafted to complement every meal.
      </p>

      <div className="search-row">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search for a drink..."
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button">
          Search
        </button>
      </div>

      {loading && <p className="status-text">Loading drinks...</p>}
      {error && <p className="error-text">{error}</p>}

      {searched && !loading && drinks.length === 0 && !error && (
        <p className="status-text">No drinks found. Try a different search.</p>
      )}

      {drinks.length > 0 && (
        <ul className="drink-grid">
          {drinks.map((drink) => (
            <li key={drink.idDrink} className="drink-card">
              {drink.strDrinkThumb && (
                <img
                  src={drink.strDrinkThumb}
                  alt={drink.strDrink}
                  className="drink-card-image"
                />
              )}
              <div className="drink-card-content">
                <h2 className="drink-card-title">{drink.strDrink}</h2>
                {drink.strCategory && (
                  <p className="drink-card-text">
                    Category: {drink.strCategory}
                  </p>
                )}
                {drink.strAlcoholic && (
                  <p className="drink-card-text">{drink.strAlcoholic}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {!searched && (
        <div className="default-categories">
          <div className="default-card">
            <img
              src={drinkImages.coffee}
              alt="Coffee"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Coffee</h3>
              <p>Warm, bold, and perfect for mornings.</p>
            </div>
          </div>

          <div className="default-card">
            <img
              src={drinkImages.tea}
              alt="Tea"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Tea</h3>
              <p>Relaxing, classic, and full of flavor.</p>
            </div>
          </div>

          <div className="default-card">
            <img
              src={drinkImages.smoothie}
              alt="Smoothies"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Smoothies</h3>
              <p>Fresh, fruity, and refreshing blends.</p>
            </div>
          </div>

          <div className="default-card">
            <img
              src={drinkImages.alc}
              alt="Alcohol"
              className="default-card-image"
            />
            <div className="default-card-content">
              <h3>Alcohol</h3>
              <p>From cocktails to classics, choose your vibe.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DrinkPage;