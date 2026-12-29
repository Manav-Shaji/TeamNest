import { ArrowRight, Heart, LayoutDashboard, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userLoggedOut } from "../redux/userSlice.js";

// Use the first letter of the first two words in the name.
function getInitials(name) {
  const words = name.split(" ").filter(Boolean).slice(0, 2);
  return words.map((word) => word[0]).join("").toUpperCase();
}

function Profile() {
  const user = useSelector((state) => state.user.currentUser);
  const employees = useSelector((state) => state.employees.employees);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employee = employees.find(
    (directoryEmployee) => directoryEmployee.email.toLowerCase() === user?.email,
  );

  if (!user) {
    return (
      <main className="page-shell">
        <section className="empty-state">
          <h1>Sign in to view your account</h1>
          <Link to="/login">Sign in</Link>
        </section>
      </main>
    );
  }

  const handleLogout = () => {
    dispatch(userLoggedOut());
    navigate("/");
  };

  return (
    <main className="page-shell">
      <section className="profile-card team-account-card card">
        <div className="team-welcome-banner">
          <div className="team-account-avatar">{getInitials(user.name)}</div>
          <div><span className="team-welcome-kicker">YOUR ACCOUNT</span><h1>{user.name}</h1><p>{user.email}</p></div>
        </div>
        <div className="team-account-body">
          <div className="team-account-heading"><h2>Account overview</h2><span className="badge team-role-badge">{user.role === "admin" ? "Administrator" : "Member"}</span></div>
          <p>{employee ? `${employee.jobTitle} · ${employee.department}` : "Your employee directory profile can be linked when its work email matches."}</p>
          <div className="team-account-links">
            <Link to="/dashboard" className="team-account-link"><LayoutDashboard size={20} /> My dashboard <ArrowRight size={16} /></Link>
            {user.role === "admin" && <Link to="/admin/dashboard" className="team-account-link"><ShieldCheck size={20} /> Admin dashboard <ArrowRight size={16} /></Link>}
            <Link to="/favorites" className="team-account-link"><Heart size={20} /> Favorite employees <ArrowRight size={16} /></Link>
            {employee && <Link to={`/employee/${employee.id}`} className="team-account-link"><UserRound size={20} /> My employee profile <ArrowRight size={16} /></Link>}
          </div>
          <button type="button" className="secondary-button mt-3" onClick={handleLogout}><LogOut size={16} /> Sign out</button>
        </div>
      </section>
    </main>
  );
}

export default Profile;
