import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Heart,
  LayoutGrid,
  LogIn,
  LogOut,
  Moon,
  Sun,
  Users,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLoggedOut } from "../redux/userSlice.js";

function Navbar({ favoriteCount, collapsed, onToggleSidebar }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileButton = useRef(null);
  const dashboardPath = user?.role === "admin" ? "/admin/dashboard" : "/dashboard";

  function closeProfile() {
    setProfileOpen(false);
  }

  const handleLogout = () => {
    closeProfile();
    dispatch(userLoggedOut());
    navigate("/");
  };

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <div className="sidebar-brand-row">
        <Link to="/" className="brand" aria-label="TeamNest home">
          <span className="brand-mark"><Users size={20} /></span>
          <span>
            <strong>TeamNest</strong>
            <small>People operations</small>
          </span>
        </Link>
        <button type="button" className="sidebar-collapse-button" aria-controls="public-navigation" aria-expanded={!collapsed} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onToggleSidebar}>
          {collapsed ? <ChevronRight size={18} aria-hidden="true" /> : <ChevronLeft size={18} aria-hidden="true" />}
        </button>
        </div>
        <div className="nav-section" id="public-navigation">
          <span className="nav-label">Workspace</span>
          <div className="nav-links">
            <NavLink to="/" end title="Directory" aria-label="Directory"><LayoutGrid size={16} aria-hidden="true" /><span className="nav-text">Directory</span></NavLink>
            <NavLink to="/favorites" title="Favorites" aria-label={`Favorites, ${favoriteCount} saved`}>
              <Heart size={16} aria-hidden="true" />
              <span className="nav-text">Favorites</span>
              <span className="nav-count">{favoriteCount}</span>
            </NavLink>
            {user ? (
              <>
                <div className="account-dropdown" onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) closeProfile();
                }} onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    closeProfile();
                    profileButton.current?.focus();
                  }
                }}>
                  <button ref={profileButton} type="button" className="account-toggle" aria-label="Profile menu" aria-expanded={profileOpen} aria-controls="account-dropdown-links" onClick={() => setProfileOpen(!profileOpen)}>
                    <CircleUserRound size={20} aria-hidden="true" /> <span>My account</span>
                  </button>
                  {profileOpen && (
                    <div id="account-dropdown-links" className="account-dropdown-links">
                      <Link to="/profile" onClick={closeProfile}>My Profile</Link>
                      <Link to={dashboardPath} onClick={closeProfile}>Dashboard</Link>
                    </div>
                  )}
                </div>
                <button className="nav-logout secondary-button" type="button" onClick={handleLogout} title="Logout" aria-label="Logout"><LogOut size={16} aria-hidden="true" /> <span className="nav-text">Logout</span></button>
              </>
            ) : (
              <NavLink to="/login" title="Login" aria-label="Login"><LogIn size={16} aria-hidden="true" /> <span className="nav-login-label">Login</span></NavLink>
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
