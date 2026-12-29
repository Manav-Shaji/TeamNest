import { Building2, Heart, UserRoundCheck, Users, Wifi } from "lucide-react";

function Dashboard({ employees, favoriteCount }) {
  const departments = [];
  for (const employee of employees) {
    if (!departments.includes(employee.department)) {
      departments.push(employee.department);
    }
  }
  const activeCount = employees.filter((employee) => employee.status === "Active").length;
  const remoteCount = employees.filter((employee) => employee.workMode === "Remote").length;
  const departmentCounts = departments
    .map((department) => ({
      department,
      count: employees.filter((employee) => employee.department === department).length,
    }))
    .sort((firstDepartment, secondDepartment) => secondDepartment.count - firstDepartment.count);
  const maximumDepartmentCount = Math.max(
    ...departmentCounts.map((departmentSummary) => departmentSummary.count),
    1,
  );
  const cards = [
    { label: "Employees", value: employees.length, detail: "All records", icon: Users },
    { label: "Departments", value: departments.length, detail: "Company-wide", icon: Building2 },
    { label: "Active", value: activeCount, detail: "Currently employed", icon: UserRoundCheck },
    { label: "Remote", value: remoteCount, detail: "Work from anywhere", icon: Wifi },
    { label: "Favorites", value: favoriteCount, detail: "Saved profiles", icon: Heart },
  ];

  return (
    <section className="dashboard-section" aria-label="Employee summary">
      <div className="dashboard-grid">
        {cards.map(({ label, value, detail, icon: Icon }) => (
          <article className="stat-card card" key={label}>
            <span className="team-stat-icon"><Icon size={18} aria-hidden="true" /></span>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
            <small>{detail}</small>
          </article>
        ))}
      </div>
      <div className="department-chart card">
        <div className="chart-heading">
          <div>
            <p>Team overview</p>
            <h2>Employees by department</h2>
          </div>
          <span>{departments.length} departments</span>
        </div>
        <div className="department-bars">
          {departmentCounts.map(({ department, count }) => (
            <div className="department-bar-row" key={department}>
              <span>{department}</span>
              <div className="department-track progress" role="progressbar" aria-label={`${department}: ${count} employees`} aria-valuenow={count} aria-valuemin={0} aria-valuemax={maximumDepartmentCount}>
                <span className="progress-bar" style={{ width: `${(count / maximumDepartmentCount) * 100}%` }} />
              </div>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
