import { ArrowRight, Heart, MapPin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

function Badge({ value, type }) {
  const normalized = value.toLowerCase().replaceAll(" ", "-");
  return <span className={`badge badge-${type}-${normalized}`}><i aria-hidden="true" />{value}</span>;
}

function EmployeeCard({ employee, isFavorite, onToggleFavorite }) {
  return (
    <article className="employee-card card">
      <div className="card-top">
        <div className="employee-card-identity">
          <img src={employee.image} alt="" loading="lazy" decoding="async" />
          <div className="employee-card-name"><h2>{employee.name}</h2><p className="job-title">{employee.jobTitle}</p><p className="department-name">{employee.department}</p></div>
        </div>
        <button
          type="button"
          className={`favorite-button ${isFavorite ? "selected" : ""}`}
          onClick={() => onToggleFavorite(employee.id)}
          aria-label={isFavorite ? `Remove ${employee.name} from favorites` : `Add ${employee.name} to favorites`}>
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="card-body">
        <div className="badges">
          <Badge value={employee.status} type="status" />
          <Badge value={employee.workMode} type="mode" />
          <Badge value={employee.employmentType} type="type" />
        </div>
        <div className="contact-row">
          <span><MapPin size={14} />{employee.location}</span>
          <a href={`mailto:${employee.email}`}><Mail size={14} />Email</a>
        </div>
        <div className="skill-list">
          {employee.skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
        <Link className="profile-link" to={`/employee/${employee.id}`}>View profile <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

export default EmployeeCard;
