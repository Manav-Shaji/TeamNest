import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, Link, Outlet, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, CircleUserRound, Heart, LayoutDashboard, LogOut, ShieldCheck, Users } from "lucide-react";
import { userLoggedOut } from "../redux/userSlice.js";

function DashboardLayout() {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(() => window.matchMedia("(min-width: 992px)").matches);
  const links = user?.role === "admin"
    ? [
        { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/admin/accounts", label: "Account management", icon: ShieldCheck },
        { to: "/dashboard", label: "My dashboard", icon: CircleUserRound },
      ]
    : [{ to: "/dashboard", label: "Dashboard", icon: LayoutDashboard }];
  links.push(
    { to: "/favorites", label: "Favorites", icon: Heart },
    { to: "/", label: "Directory", icon: Users },
  );

  function signOut() {
    dispatch(userLoggedOut());
    navigate("/login");
  }

  return (
    <div className="workspace-dashboard">
      <aside className={`workspace-sidebar ${expanded ? "expanded" : ""}`}>
        <button type="button" className="theme-toggle workspace-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="workspace-dashboard-links" aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}>
          {expanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
        <nav id="workspace-dashboard-links" aria-label="Dashboard navigation">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end title={label} aria-label={label}>
              <Icon size={20} aria-hidden="true" />
              {expanded && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="workspace-content">
        <header className="workspace-header" aria-label="Dashboard account actions">
          <Link to="/" className="workspace-brand" aria-label="TeamNest home"><Users size={21} aria-hidden="true" /><span>TeamNest</span></Link>
          <Link to="/profile" className="icon-action" aria-label="My Profile" title="My Profile"><CircleUserRound size={20} aria-hidden="true" /> <span>My Profile</span></Link>
          <button type="button" className="icon-action" aria-label="Sign out" onClick={signOut} title="Sign out"><LogOut size={20} aria-hidden="true" /> <span>Sign out</span></button>
        </header>
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
