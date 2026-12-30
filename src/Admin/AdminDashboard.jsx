import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ShieldCheck, Users, UserRoundCheck } from "lucide-react";
import Dashboard from "../components/Dashboard";


const EMPTY_LIST = [];

function AdminDashboard() {
  const employees = useSelector((state) => state.employees.employees);
  const users = useSelector((state) => state.user.users);
  const user = useSelector((state) => state.user.currentUser);
  const favorites = useSelector((state) => state.user.favoritesByUser[user?.email] || EMPTY_LIST);

  const cards = [
    { label: "Accounts", value: users.length, icon: Users },
    { label: "Administrators", value: users.filter((account) => account.role === "admin").length, icon: ShieldCheck },
    { label: "Active accounts", value: users.filter((account) => account.status === "Active").length, icon: UserRoundCheck },
  ];

  return (
    <main className="page-shell">
      <section className="directory-heading">
        <div>
          <p className="section-eyebrow">People operations</p>
          <h1>Admin dashboard</h1>
          <p>Company-wide directory and account overview.</p>
        </div>
      </section>
      <section className="dashboard-grid mb-4" aria-label="Account summary">
        {cards.map(({ label, value, icon: Icon }) => (
          <article className="stat-card card" key={label}>
            <Icon size={20} aria-hidden="true" />
            <div><span>{label}</span><strong>{value}</strong></div>
          </article>
        ))}
      </section>
      <Dashboard employees={employees} favoriteCount={favorites.length} />
      <div className="profile-actions">
        <Link className="primary-button" to="/">Manage employee directory</Link>
        <Link className="secondary-button" to="/admin/accounts">Manage accounts</Link>
      </div>
    </main>
  );
}

export default AdminDashboard;
