function FilterSelect({ label, name, value, options, placeholder, onChange }) {
  return (
    <select aria-label={label} name={name} value={value} onChange={onChange}>
      <option value="">{placeholder}</option>
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  );
}

function DirectoryFilters({ employees, filters, showFilters, onFilterChange, onReset }) {
  function getOptions(field) {
    // Set removes duplicate values before the dropdown is sorted.
    return [...new Set(employees.map((employee) => employee[field]))].sort();
  }

  return (
    <section id="directory-filters" className={`filter-row ${showFilters ? "" : "d-none"}`}>
      <FilterSelect label="Department" name="department" placeholder="All departments"
        value={filters.department} options={getOptions("department")} onChange={onFilterChange} />
      <FilterSelect label="Location" name="location" placeholder="All locations"
        value={filters.location} options={getOptions("location")} onChange={onFilterChange} />
      <FilterSelect label="Employment type" name="employmentType" placeholder="All employment types"
        value={filters.employmentType} options={getOptions("employmentType")} onChange={onFilterChange} />
      <FilterSelect label="Status" name="status" placeholder="All statuses"
        value={filters.status} options={getOptions("status")} onChange={onFilterChange} />
      <FilterSelect label="Work mode" name="workMode" placeholder="All work modes"
        value={filters.workMode} options={getOptions("workMode")} onChange={onFilterChange} />
      <label className="recent-filter">
        <input type="checkbox" name="recent" checked={filters.recent} onChange={onFilterChange} />
        Hired in last year
      </label>
      <button type="button" className="reset-button" onClick={onReset}>Reset all</button>
    </section>
  );
}

export default DirectoryFilters;
