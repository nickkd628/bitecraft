
export const searchDrinks = async (query) => {
    const res = await fetch (
    `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`

    )
    const data = await res.json();

    return data.drinks ?? [];
    
}