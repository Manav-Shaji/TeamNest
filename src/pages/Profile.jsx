import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userLoggedOut } from "../redux/userSlice.js";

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
      <section className="profile-card">
        <p className="profile-eyebrow">Your TeamNest account</p>
        <h1>{user.name}</h1>
        <p>{user.email}</p>
        {employee ? (
          <p>Directory profile: {employee.jobTitle} · {employee.department}</p>
        ) : (
          <p>Your employee directory profile can be linked when its work email matches.</p>
        )}
        <div className="profile-actions">
          <Link to="/favorites" className="icon-action">Favorite employees</Link>
          {employee && <Link to={`/employee/${employee.id}`} className="icon-action">My employee profile</Link>}
          <button type="button" className="secondary-button" onClick={handleLogout}>Sign out</button>
        </div>
        <small>Demo only: account information is stored in this browser and is not secure authentication.</small>
      </section>
    </main>
  );
}

export default Profile;
