import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Copy, Heart, Pencil } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { employeeUpdated, employeeDeleted } from "../redux/employeeSlice.js";
import { employeeFavoriteToggled } from "../redux/userSlice.js";

const employeeSchema = Yup.object({
  name: Yup.string().trim().required("This field is required."),
  email: Yup.string()
    .email("Enter a valid email address.")
    .required("This field is required."),
  phone: Yup.string().trim().required("This field is required."),
  jobTitle: Yup.string().trim().required("This field is required."),
  department: Yup.string().trim().required("This field is required."),
  location: Yup.string().trim().required("This field is required."),
  employmentType: Yup.string().required("This field is required."),
  status: Yup.string().required("This field is required."),
});

function EmployeeProfile() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employees = useSelector((state) => state.employees.employees);
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || [],
  );
  const employee = employees.find((employeeRecord) => employeeRecord.id === Number(id));
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!employee) {
    return (
      <main className="page-shell">
        <div className="empty-state"><h1>Employee not found</h1><Link to="/">Back to directory</Link></div>
      </main>
    );
  }

  const startEditing = () => {
    setEditing(true);
  };

  const saveEmployee = (values) => {
    dispatch(
      employeeUpdated({
        ...values,
        skills: employee.skills,
        projects: employee.projects,
      }),
    );
    setEditing(false);
    toast.success("Employee details updated.");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(employee.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const isFavorite = favorites.includes(employee.id);
  const toggleFavorite = () => {
    dispatch(employeeFavoriteToggled(employee.id));
    if (isFavorite) {
      toast.info("Employee removed from favorites.");
    } else {
      toast.success("Employee added to favorites.");
    }
  };

  const deleteEmployee = () => {
    if (!window.confirm(`Delete ${employee.name} from the directory?`)) {
      return;
    }
    dispatch(employeeDeleted(employee.id));
    toast.success("Employee deleted.");
    navigate("/");
  };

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
            <button type="button" className={`icon-action ${isFavorite ? "selected" : ""}`} aria-pressed={isFavorite} onClick={toggleFavorite}>
              <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />Favorite
            </button>
            <button type="button" className="icon-action" onClick={startEditing}><Pencil size={17} />Edit profile</button>
            <button type="button" className="icon-action" onClick={deleteEmployee}>Delete employee</button>
          </div>
        </div>

        {editing ? (
          <Formik
            key={employee.id}
            initialValues={employee}
            validationSchema={employeeSchema}
            onSubmit={saveEmployee}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <form className="edit-form" noValidate onSubmit={handleSubmit}>
                <h2>Edit employee profile</h2>
                <div className="form-grid">
                  {[
                    ["name", "Name"], ["email", "Email"], ["phone", "Phone"], ["jobTitle", "Job title"],
                    ["department", "Department"], ["location", "Location"], ["employmentType", "Employment type"], ["status", "Status"],
                  ].map(([field, label]) => {
                    let fieldControl;

                    if (field === "employmentType") {
                      fieldControl = (
                        <select
                          name={field}
                          value={values[field]}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        >
                          <option>Full Time</option>
                          <option>Contract</option>
                          <option>Intern</option>
                        </select>
                      );
                    } else if (field === "status") {
                      fieldControl = (
                        <select
                          name={field}
                          value={values[field]}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        >
                          <option>Active</option>
                          <option>On Leave</option>
                          <option>Notice Period</option>
                        </select>
                      );
                    } else {
                      fieldControl = (
                        <input
                          name={field}
                          type={field === "email" ? "email" : "text"}
                          value={values[field]}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={touched[field] && Boolean(errors[field])}
                        />
                      );
                    }

                    return (
                      <label key={field}>
                        {label}
                        {fieldControl}
                        {touched[field] && errors[field] && (
                          <small className="field-error">{errors[field]}</small>
                        )}
                      </label>
                    );
                  })}
                </div>
                <div className="form-actions">
                  <button type="button" className="secondary-button" onClick={() => setEditing(false)}>Cancel</button>
                  <button type="submit" className="primary-button">Save changes</button>
                </div>
              </form>
            )}
          </Formik>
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
