import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/HomePage.jsx";
import AboutUs from "./components/AboutUsPage.jsx";
import Drinks from "./components/DrinkPage.jsx";
import Meals from "./components/MealPage.jsx";
import MealsAndDrinks from "./components/MealAndDrinkPage.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/drinks" element={<Drinks />} />
        <Route path="/meals" element={<Meals />} />
        <Route path="/meal-and-drink" element={<MealsAndDrinks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;