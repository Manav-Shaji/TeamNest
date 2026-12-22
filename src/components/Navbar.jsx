import {
  Heart,
  LayoutGrid,
  Moon,
  ShieldCheck,
  Sun,
  Users,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLoggedOut } from "../redux/userSlice.js";

function Navbar({ favoriteCount }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLoggedOut());
    navigate("/");
  };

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
            {user ? (
              <>
                <NavLink to="/profile">My account</NavLink>
                {user.role === "admin" && (
                  <NavLink to="/admin/accounts">
                    <ShieldCheck size={16} />
                    Account management
                  </NavLink>
                )}
                <button className="secondary-button" type="button" onClick={handleLogout}>Sign out</button>
              </>
            ) : (
              <NavLink to="/login">Sign in</NavLink>
            )}
          </div>
        </div>
        <div className="nav-footer">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => dispatch(toggleTheme())}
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
