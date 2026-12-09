import { useState } from "react";
import { ArrowLeft, Copy, Heart, Pencil } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";

function EmployeeProfile() {
  const { id } = useParams();
  const { employees, favorites, toggleFavorite, updateEmployee } = useEmployees();
  const employee = employees.find((item) => item.id === Number(id));
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(employee ? { ...employee } : null);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  if (!employee) {
    return (
      <main className="page-shell">
        <div className="empty-state"><h1>Employee not found</h1><Link to="/">Back to directory</Link></div>
      </main>
    );
  }

  const startEditing = () => {
    setForm({ ...employee });
    setErrors({});
    setEditing(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const saveEmployee = (event) => {
    event.preventDefault();
    const requiredFields = ["name","email","phone","jobTitle","department","location","employmentType","status"];
    const nextErrors = {};
    requiredFields.forEach((field) => {
      if (!form[field].trim()) nextErrors[field] = "This field is required";
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    updateEmployee({ ...form, skills: employee.skills, projects: employee.projects });
    setEditing(false);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(employee.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const isFavorite = favorites.includes(employee.id);

  return (
    <main className="page-shell profile-page">
      <Link to="/" className="back-link"><ArrowLeft size={17} />Back to directory</Link>
      <section className="profile-card">
        <div className="profile-hero">
          <img src={employee.image} alt={employee.name} />
          <div>
            <p className="profile-eyebrow">{employee.department}</p>
            <h1>{employee.name}</h1>
            <p className="profile-role">{employee.jobTitle}</p>
            <div className="badges">
              <span className="badge">{employee.status}</span>
              <span className="badge">{employee.workMode}</span>
              <span className="badge">{employee.employmentType}</span>
            </div>
          </div>
          <div className="profile-actions">
            <button type="button" className={`icon-action ${isFavorite ? "selected" : ""}`} onClick={() => toggleFavorite(employee.id)}>
              <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />Favorite
            </button>
            <button type="button" className="icon-action" onClick={startEditing}><Pencil size={17} />Edit profile</button>
          </div>
        </div>

        {editing ? (
          <form className="edit-form" onSubmit={saveEmployee}>
            <h2>Edit employee profile</h2>
            <div className="form-grid">
              {[
                ["name","Name"],["email","Email"],["phone","Phone"],["jobTitle","Job title"],
                ["department","Department"],["location","Location"],["employmentType","Employment type"],["status","Status"]
              ].map(([field, label]) => (
                <label key={field}>
                  {label}
                  {field === "employmentType" ? (
                    <select name={field} value={form[field]} onChange={handleChange}>
                      <option>Full Time</option><option>Contract</option><option>Intern</option>
                    </select>
                  ) : field === "status" ? (
                    <select name={field} value={form[field]} onChange={handleChange}>
                      <option>Active</option><option>On Leave</option><option>Notice Period</option>
                    </select>
                  ) : (
                    <input name={field} value={form[field]} onChange={handleChange} />
                  )}
                  {errors[field] && <small className="field-error">{errors[field]}</small>}
                </label>
              ))}
            </div>
            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setEditing(false)}>Cancel</button>
              <button type="submit" className="primary-button">Save changes</button>
            </div>
          </form>
        ) : (
          <div className="profile-details">
            <div className="detail-section">
              <h2>Contact information</h2>
              <dl>
                <div><dt>Email</dt><dd>{employee.email}</dd></div>
                <div><dt>Phone</dt><dd>{employee.phone}</dd></div>
                <div><dt>Location</dt><dd>{employee.location}</dd></div>
                <div><dt>Manager</dt><dd>{employee.manager}</dd></div>
              </dl>
              <button type="button" className="copy-button" onClick={copyEmail}><Copy size={15} />{copied ? "Copied" : "Copy email"}</button>
            </div>
            <div className="detail-section">
              <h2>Employment</h2>
              <dl>
                <div><dt>Joining date</dt><dd>{employee.joiningDate}</dd></div>
                <div><dt>Work mode</dt><dd>{employee.workMode}</dd></div>
                <div><dt>Employment type</dt><dd>{employee.employmentType}</dd></div>
                <div><dt>Rating</dt><dd>{employee.rating.toFixed(1)} / 5</dd></div>
              </dl>
            </div>
            <div className="detail-section wide">
              <h2>Skills</h2>
              <div className="skill-list">{employee.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
            <div className="detail-section wide">
              <h2>Projects</h2>
              <div className="project-list">{employee.projects.map((project) => <span key={project}>{project}</span>)}</div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default EmployeeProfile;
