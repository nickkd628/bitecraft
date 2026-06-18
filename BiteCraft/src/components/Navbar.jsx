import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="site-navbar">
      <div className="navbar-brand">
        <Link to="/">BiteCraft</Link>
      </div>

      <div className="navbar-links">
        <Link to="/" className="nav-pill">Home</Link>
        <Link to="/about-us" className="nav-pill">About Us</Link>
        <Link to="/drinks" className="nav-pill">Drinks</Link>
        <Link to="/meals" className="nav-pill">Meals</Link>
        <Link to="/meal-and-drink" className="nav-pill">Meals & Drinks</Link>
      </div>
    </nav>
  );
};

export default Navbar;