import { useDeferredValue, useEffect, useRef, useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Grid2X2, Plus, Search, TableProperties, X } from "lucide-react";
import Dashboard from "../components/Dashboard";
import EmployeeCard from "../components/EmployeeCard";
import EmployeeTable from "../components/EmployeeTable";
import { employeeAdded } from "../redux/employeeSlice.js";
import { employeeFavoriteToggled } from "../redux/userSlice.js";

const emptyFilters = {
  department: "",
  location: "",
  employmentType: "",
  status: "",
  workMode: "",
  recent: false,
};

const employeeValues = {
  name: "",
  email: "",
  phone: "",
  jobTitle: "",
  department: "Engineering",
  location: "",
  workMode: "Office",
  employmentType: "Full Time",
  status: "Active",
};

const employeeSchema = Yup.object({
  name: Yup.string().trim().required("Name is required."),
  email: Yup.string()
    .email("Enter a valid email address.")
    .required("Email is required."),
  phone: Yup.string().trim().required("Phone is required."),
  jobTitle: Yup.string().trim().required("Job title is required."),
  department: Yup.string().trim().required("Department is required."),
  location: Yup.string().trim().required("Location is required."),
});

function Home({ favoritesOnly = false }) {
  const dispatch = useDispatch();
  const employees = useSelector((state) => state.employees.employees);
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || [],
  );
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [filters, setFilters] = useState(emptyFilters);
  const [sortBy, setSortBy] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [view, setView] = useState("cards");
  const [visibleCount, setVisibleCount] = useState(12);
  const [showAddForm, setShowAddForm] = useState(false);
  const addModalRef = useRef(null);
  const addEmployeeButtonRef = useRef(null);
  const toggleFavorite = (id) => {
    const isFavorite = favorites.includes(id);
    dispatch(employeeFavoriteToggled(id));
    if (isFavorite) {
      toast.info("Employee removed from favorites.");
    } else {
      toast.success("Employee added to favorites.");
    }
  };

  useEffect(() => {
    if (!showAddForm) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowAddForm(false);
        addEmployeeButtonRef.current?.focus();
      }
      if (event.key === "Tab" && addModalRef.current) {
        const focusableElements = addModalRef.current.querySelectorAll(
          'input, select, button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    addModalRef.current?.querySelector("input")?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showAddForm]);

  const filterOptions = (filterField) =>
    [...new Set(employees.map((employee) => employee[filterField]))].sort();

  const searchQuery = deferredSearch.toLowerCase().trim();
  const recentCutoff = new Date();
  recentCutoff.setFullYear(recentCutoff.getFullYear() - 1);
  let filteredEmployees = employees;

  if (searchQuery) {
    filteredEmployees = filteredEmployees.filter(
      (employee) =>
        employee.name.toLowerCase().includes(searchQuery) ||
        employee.jobTitle.toLowerCase().includes(searchQuery) ||
        employee.email.toLowerCase().includes(searchQuery) ||
        employee.skills.some((skill) => skill.toLowerCase().includes(searchQuery)),
    );
  }
  if (filters.department) {
    filteredEmployees = filteredEmployees.filter(
      (employee) => employee.department === filters.department,
    );
  }
  if (filters.location) {
    filteredEmployees = filteredEmployees.filter(
      (employee) => employee.location === filters.location,
    );
  }
  if (filters.employmentType) {
    filteredEmployees = filteredEmployees.filter(
      (employee) => employee.employmentType === filters.employmentType,
    );
  }
  if (filters.status) {
    filteredEmployees = filteredEmployees.filter(
      (employee) => employee.status === filters.status,
    );
  }
  if (filters.workMode) {
    filteredEmployees = filteredEmployees.filter(
      (employee) => employee.workMode === filters.workMode,
    );
  }
  if (favoritesOnly) {
    filteredEmployees = filteredEmployees.filter((employee) =>
      favorites.includes(employee.id),
    );
  }
  if (filters.recent) {
    filteredEmployees = filteredEmployees.filter(
      (employee) => new Date(employee.joiningDate) >= recentCutoff,
    );
  }

  const sortDirectionMultiplier = sortDirection === "asc" ? 1 : -1;
  filteredEmployees = [...filteredEmployees].sort((firstEmployee, secondEmployee) => {
    let firstValue;
    let secondValue;

    switch (sortBy) {
      case "joiningDate":
        firstValue = firstEmployee.joiningDate;
        secondValue = secondEmployee.joiningDate;
        break;
      case "jobTitle":
        firstValue = firstEmployee.jobTitle;
        secondValue = secondEmployee.jobTitle;
        break;
      case "department":
        firstValue = firstEmployee.department;
        secondValue = secondEmployee.department;
        break;
      default:
        firstValue = firstEmployee.name;
        secondValue = secondEmployee.name;
    }

    firstValue = String(firstValue).toLowerCase();
    secondValue = String(secondValue).toLowerCase();
    if (firstValue < secondValue) return -sortDirectionMultiplier;
    if (firstValue > secondValue) return sortDirectionMultiplier;
    return 0;
  });

  const activeFilters = Object.keys(filters).filter((filterName) =>
    filters[filterName],
  );

  const resetAll = () => {
    setSearch("");
    setFilters(emptyFilters);
    setSortBy("name");
    setSortDirection("asc");
    setVisibleCount(12);
  };

  const handleFilter = (event) => {
    const { name, value, checked } = event.target;
    setFilters((current) => ({
      ...current,
      [name]: name === "recent" ? checked : value,
    }));
    setVisibleCount(12);
  };

  const handleAddSubmit = (values) => {
    dispatch(employeeAdded({
      ...values,
      joiningDate: new Date().toISOString().slice(0, 10),
      manager: "Unassigned",
      skills: [],
      projects: [],
      image: "https://randomuser.me/api/portraits/lego/1.jpg",
      rating: 0,
    }));
    setShowAddForm(false);
  };

  const displayedEmployees = filteredEmployees.slice(0, visibleCount);

  return (
    <main className="page-shell">
      <Dashboard employees={employees} favoriteCount={favorites.length} />
      <section className="directory-heading">
        <div>
          <p className="section-eyebrow">{favoritesOnly ? "Saved team" : "People directory"}</p>
          <div className="directory-title-row">
            <h1>{favoritesOnly ? "Favorite employees" : "Employee directory"}</h1>
            <span className="employee-count">{filteredEmployees.length} employees</span>
          </div>
        </div>
        <button ref={addEmployeeButtonRef} type="button" className="primary-button" onClick={() => setShowAddForm(true)}>
          <Plus size={17} />Add employee
        </button>
      </section>

      <section className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(event) => { setSearch(event.target.value); setVisibleCount(12); }}
            placeholder="Search name, job, email or skill"
            aria-label="Search employees"
          />
          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearch("")}
              aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </label>
        <div className="toolbar-actions">
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort by">
            <option value="name">Name</option>
            <option value="joiningDate">Joining date</option>
            <option value="jobTitle">Job title</option>
            <option value="department">Department</option>
          </select>
          <select value={sortDirection} onChange={(event) => setSortDirection(event.target.value)} aria-label="Sort direction">
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
          <div className="view-toggle" aria-label="Display mode">
            <button type="button" className={view === "cards" ? "active" : ""} onClick={() => setView("cards")} aria-label="Card view"><Grid2X2 size={17} /></button>
            <button type="button" className={view === "table" ? "active" : ""} onClick={() => setView("table")} aria-label="Table view"><TableProperties size={17} /></button>
          </div>
        </div>
      </section>

      <section className="filter-row">
        <select name="department" value={filters.department} onChange={handleFilter}>
          <option value="">All departments</option>
          {filterOptions("department").map((option) => <option key={option}>{option}</option>)}
        </select>
        <select name="location" value={filters.location} onChange={handleFilter}>
          <option value="">All locations</option>
          {filterOptions("location").map((option) => <option key={option}>{option}</option>)}
        </select>
        <select name="employmentType" value={filters.employmentType} onChange={handleFilter}>
          <option value="">All employment types</option>
          {filterOptions("employmentType").map((option) => <option key={option}>{option}</option>)}
        </select>
        <select name="status" value={filters.status} onChange={handleFilter}>
          <option value="">All statuses</option>
          {filterOptions("status").map((option) => <option key={option}>{option}</option>)}
        </select>
        <select name="workMode" value={filters.workMode} onChange={handleFilter}>
          <option value="">All work modes</option>
          {filterOptions("workMode").map((option) => <option key={option}>{option}</option>)}
        </select>
        <label className="recent-filter"><input type="checkbox" name="recent" checked={filters.recent} onChange={handleFilter} />Hired in last year</label>
        <button type="button" className="reset-button" onClick={resetAll}>Reset all</button>
      </section>

      <div className="results-summary" aria-live="polite">
        <span>
          <strong>{filteredEmployees.length}</strong>{" "}
          {filteredEmployees.length === 1 ? "employee" : "employees"}
        </span>
        {activeFilters.length > 0 && (
          <button type="button" onClick={resetAll}>
            {activeFilters.length} active filter{activeFilters.length === 1 ? "" : "s"}
            <X size={14} />
          </button>
        )}
      </div>

      {filteredEmployees.length === 0 ? (
        <section className="empty-state">
          <h2>No employees found</h2>
          <p>Try changing your search or filters.</p>
          <button type="button" className="primary-button" onClick={resetAll}>Reset search and filters</button>
        </section>
      ) : (
        <>
          {view === "cards" ? (
            <section className="employee-grid">
              {displayedEmployees.map((employee) => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                  isFavorite={favorites.includes(employee.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </section>
          ) : (
            <EmployeeTable employees={displayedEmployees} favorites={favorites} onToggleFavorite={toggleFavorite} />
          )}
          {visibleCount < filteredEmployees.length && (
            <button type="button" className="load-more" onClick={() => setVisibleCount((count) => count + 8)}>Load more</button>
          )}
        </>
      )}

      {showAddForm && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowAddForm(false);
        }}>
          <Formik
            initialValues={employeeValues}
            validationSchema={employeeSchema}
            onSubmit={handleAddSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <form
                ref={addModalRef}
                className="add-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-employee-title"
                noValidate
                onSubmit={handleSubmit}>
                <h2 id="add-employee-title">Add new employee</h2>
                <div className="form-grid">
                  {["name", "email", "phone", "jobTitle", "department", "location"].map((field) => (
                    <label key={field}>
                      {field === "jobTitle" ? "Job title" : field.charAt(0).toUpperCase() + field.slice(1)}
                      <input
                        name={field}
                        type={field === "email" ? "email" : "text"}
                        value={values[field]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={touched[field] && Boolean(errors[field])}
                      />
                      {touched[field] && errors[field] && (
                        <small className="field-error">{errors[field]}</small>
                      )}
                    </label>
                  ))}
                </div>
                <div className="form-actions">
                  <button type="button" className="secondary-button" onClick={() => setShowAddForm(false)}>Cancel</button>
                  <button type="submit" className="primary-button">Add employee</button>
                </div>
              </form>
            )}
          </Formik>
        </div>
      )}
    </main>
  );
}

export default Home;
