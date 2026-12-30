import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

function EmployeeTable({ employees, favorites, onToggleFavorite }) {
  return (
    <div className="table-wrap">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Job title</th>
            <th>Department</th>
            <th>Location</th>
            <th>Status</th>
            <th>Work mode</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => {
            const isFavorite = favorites.includes(employee.id);
            return (
              <tr key={employee.id}>
                <td>
                  <div className="table-person">
                    <img src={employee.image} alt=""  loading="lazy" decoding="async" />
                    <div><strong>{employee.name}</strong><span>{employee.email}</span></div>
                  </div>
                </td>
                <td>{employee.jobTitle}</td>
                <td>{employee.department}</td>
                <td>{employee.location}</td>
                <td><span className={`table-status badge badge-status-${employee.status.toLowerCase().replaceAll(" ", "-")}`}>{employee.status}</span></td>
                <td>{employee.workMode}</td>
                <td>
                  <div className="table-actions">
                    <button type="button" className={isFavorite ? "selected" : ""} onClick={() => onToggleFavorite(employee.id)} aria-label="Toggle favorite">
                      <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
                    </button>
                    <Link to={`/employee/${employee.id}`}>View</Link>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
