import { Heart, LayoutGrid, Moon, Sun, Users } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar({ favoriteCount }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark"><Users size={20} /></span>
          <span>
            <strong>TeamNest</strong>
            <small>People operations</small>
          </span>
        </Link>
        <div className="nav-section">
          <span className="nav-label">Workspace</span>
          <div className="nav-links">
            <NavLink to="/" end><LayoutGrid size={16} />Directory</NavLink>
            <NavLink to="/favorites">
              <Heart size={16} />
              Favorites
              <span className="nav-count">{favoriteCount}</span>
            </NavLink>
          </div>
        </div>
        <div className="nav-footer">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={theme === "light" ? "Dark theme" : "Light theme"}>
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <span>{theme === "light" ? "Light" : "Dark"} theme</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
