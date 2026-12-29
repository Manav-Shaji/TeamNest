// Return employees that match the search and every selected filter.
export function filterEmployees(employees, search, filters, favoritesOnly, favorites) {
  const searchQuery = search.trim().toLowerCase();
  const recentCutoff = new Date();
  recentCutoff.setFullYear(recentCutoff.getFullYear() - 1);

  return employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchQuery) ||
      employee.jobTitle.toLowerCase().includes(searchQuery) ||
      employee.email.toLowerCase().includes(searchQuery) ||
      employee.skills.some((skill) => skill.toLowerCase().includes(searchQuery));

    if (searchQuery && !matchesSearch) return false;
    if (filters.department && employee.department !== filters.department) return false;
    if (filters.location && employee.location !== filters.location) return false;
    if (filters.employmentType && employee.employmentType !== filters.employmentType) return false;
    if (filters.status && employee.status !== filters.status) return false;
    if (filters.workMode && employee.workMode !== filters.workMode) return false;
    if (favoritesOnly && !favorites.includes(employee.id)) return false;
    if (filters.recent && !(new Date(employee.joiningDate) >= recentCutoff)) return false;

    return true;
  });
}

export function sortEmployees(employees, sortBy, sortDirection) {
  const sortableFields = ["name", "joiningDate", "jobTitle", "department"];
  const field = sortableFields.includes(sortBy) ? sortBy : "name";

  // Copy the array first: sort() changes the original array.
  return [...employees].sort((first, second) => {
    const firstValue = String(first[field]).toLowerCase();
    const secondValue = String(second[field]).toLowerCase();
    if (firstValue === secondValue) return 0;

    if (sortDirection === "asc") {
      return firstValue < secondValue ? -1 : 1;
    }
    return firstValue < secondValue ? 1 : -1;
  });
}
