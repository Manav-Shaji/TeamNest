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
    { label: "Employees", value: employees.length, detail: "All records" },
    { label: "Departments", value: departments.length, detail: "Company-wide" },
    { label: "Active", value: activeCount, detail: "Currently employed" },
    { label: "Remote", value: remoteCount, detail: "Work from anywhere" },
    { label: "Favorites", value: favoriteCount, detail: "Saved profiles" },
  ];

  return (
    <section className="dashboard-section" aria-label="Employee summary">
      <div className="dashboard-grid">
        {cards.map(({ label, value, detail }) => (
          <article className="stat-card" key={label}>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
            <small>{detail}</small>
          </article>
        ))}
      </div>
      <div className="department-chart">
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
              <div className="department-track" aria-label={`${department}: ${count} employees`}>
                <span style={{ width: `${(count / maximumDepartmentCount) * 100}%` }} />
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
