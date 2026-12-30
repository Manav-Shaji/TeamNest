import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { BookOpenCheck, Grid2X2, Plus, Search, SlidersHorizontal, TableProperties, Users, X } from "lucide-react";
import Dashboard from "../components/Dashboard";
import EmployeeCard from "../components/EmployeeCard";
import EmployeeTable from "../components/EmployeeTable";
import DirectoryFilters from "../components/DirectoryFilters.jsx";
import { filterEmployees, sortEmployees } from "../utils/employeeDirectory.js";
import { employeeAdded } from "../redux/employeeSlice.js";
import { employeeFavoriteToggled } from "../redux/userSlice.js";


// Only administrators opening the add form need Formik and Yup on the home page.
const AddEmployeeForm = lazy(() => import("../components/AddEmployeeForm.jsx"));
const EMPTY_LIST = [];

const emptyFilters = {
  department: "",
  location: "",
  employmentType: "",
  status: "",
  workMode: "",
  recent: false,
};


function Home({ favoritesOnly = false }) {
  const dispatch = useDispatch();
  const employees = useSelector((state) => state.employees.employees);
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || EMPTY_LIST,
  );
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(emptyFilters);
  const [sortBy, setSortBy] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [view, setView] = useState("cards");
  const [showFilters, setShowFilters] = useState(false);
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

  // Keep keyboard focus inside the existing add-employee dialog.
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

  const matchingEmployees = filterEmployees(
    employees, search, filters, favoritesOnly, favorites,
  );
  const filteredEmployees = sortEmployees(matchingEmployees, sortBy, sortDirection);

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
    if (user?.role !== "admin") return;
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
      <section className="team-welcome-banner">
        <div><span className="team-welcome-kicker"><Users size={16} aria-hidden="true" /> PEOPLE WORKSPACE</span>
          <h1>{favoritesOnly ? "Your saved colleagues." : "People make the difference."}</h1>
          <p>{favoritesOnly ? "Quickly reconnect with the colleagues you have bookmarked." : "Find teammates, discover skills and stay connected across your organization."}</p>
        </div>
        <div className="team-banner-mark" aria-hidden="true"><BookOpenCheck size={50} /></div>
      </section>
      {!favoritesOnly && <Dashboard employees={employees} favoriteCount={favorites.length} />}
      <section className="directory-heading">
        <div>
          <p className="section-eyebrow">{favoritesOnly ? "Saved team" : "People directory"}</p>
          <div className="directory-title-row">
            <h2>{favoritesOnly ? "Favorite employees" : "Employee directory"}</h2>
            <span className="employee-count">{filteredEmployees.length} employees</span>
          </div>
        </div>
        {user?.role === "admin" && (
          <button ref={addEmployeeButtonRef} type="button" className="primary-button" onClick={() => setShowAddForm(true)}>
            <Plus size={17} />Add employee
          </button>
        )}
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
          <button type="button" className="secondary-button filter-toggle" aria-expanded={showFilters} aria-controls="directory-filters" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16} aria-hidden="true" /> Filters</button>
          <div className="view-toggle btn-group" role="group" aria-label="Display mode">
            <button type="button" className={view === "cards" ? "active" : ""} onClick={() => setView("cards")} aria-label="Card view"><Grid2X2 size={17} /></button>
            <button type="button" className={view === "table" ? "active" : ""} onClick={() => setView("table")} aria-label="Table view"><TableProperties size={17} /></button>
          </div>
        </div>
      </section>

      <DirectoryFilters employees={employees} filters={filters}
        showFilters={showFilters} onFilterChange={handleFilter} onReset={resetAll} />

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

      {showAddForm && user?.role === "admin" && (
        <Suspense fallback={<div className="modal-backdrop"><div className="add-modal card" role="status">Loading form...</div></div>}>
          <AddEmployeeForm modalRef={addModalRef} onSubmit={handleAddSubmit}
            onClose={() => setShowAddForm(false)} />
        </Suspense>
      )}
    </main>
  );
}

export default Home;
