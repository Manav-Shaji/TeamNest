import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Heart, BriefcaseBusiness, UserRound } from "lucide-react";


const EMPTY_LIST = [];

function MyDashboard() {
  const user = useSelector((state) => state.user.currentUser);
  const employees = useSelector((state) => state.employees.employees);
  const favorites = useSelector((state) => state.user.favoritesByUser[user?.email] || EMPTY_LIST);
  const employee = employees.find((record) => record.email.toLowerCase() === user?.email?.toLowerCase());
  const savedEmployees = employees.filter((record) => favorites.includes(record.id));

  const cards = [
    { label: "My directory profile", value: employee ? "Linked" : "Not linked", icon: UserRound },
    { label: "My projects", value: employee?.projects?.length || 0, icon: BriefcaseBusiness },
    { label: "Saved colleagues", value: savedEmployees.length, icon: Heart },
  ];

  return (
    <main className="page-shell">
      <section className="directory-heading">
        <div>
          <p className="section-eyebrow">My account</p>
          <h1>Welcome back, {user?.name}</h1>
          <p>Review your own profile, projects and saved colleagues.</p>
        </div>
      </section>
      <section className="dashboard-grid mb-4" aria-label="Personal summary">
        {cards.map(({ label, value, icon: Icon }) => (
          <article className="stat-card card" key={label}>
            <Icon size={20} aria-hidden="true" />
            <div><span>{label}</span><strong className={typeof value === "string" ? "fs-5" : ""}>{value}</strong></div>
          </article>
        ))}
      </section>
      {employee ? (
        <section className="profile-card mb-4">
          <div className="detail-section wide">
            <h2>My employee profile</h2>
            <p>{employee.jobTitle} · {employee.department} · {employee.status}</p>
            <p>Manager: {employee.manager || "Unassigned"}</p>
            <Link className="profile-link" to={`/employee/${employee.id}`}>View my profile</Link>
          </div>
          <div className="detail-section wide">
            <h2>My projects</h2>
            {employee.projects?.length ? (
              <ul>{employee.projects.map((project) => <li key={project}>{project}</li>)}</ul>
            ) : <p>No projects listed yet.</p>}
          </div>
        </section>
      ) : (
        <section className="empty-state mb-4">
          <h2>No employee profile linked yet</h2>
          <p>Your work email must match an employee directory record.</p>
          <Link to="/profile" className="profile-link">My account</Link>
        </section>
      )}
      <section className="profile-card">
        <div className="detail-section wide">
          <h2>Saved colleagues</h2>
          {savedEmployees.length ? (
            <ul>
              {savedEmployees.map((record) => (
                <li key={record.id}><Link to={`/employee/${record.id}`}>{record.name}</Link> · {record.jobTitle}</li>
              ))}
            </ul>
          ) : <p>You have not saved any colleagues yet.</p>}
          <Link to="/favorites" className="profile-link">View favorites</Link>
        </div>
      </section>
    </main>
  );
}

export default MyDashboard;
