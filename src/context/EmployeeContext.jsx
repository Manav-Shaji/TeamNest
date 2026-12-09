/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { initialEmployees } from "../data/employees";

const EmployeeContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(() =>
    readStorage("teamnestEmployees", initialEmployees),
  );
  const [favorites, setFavorites] = useState(() =>
    readStorage("teamnestFavorites", []),
  );

  useEffect(() => {
    localStorage.setItem("teamnestEmployees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem("teamnestFavorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  };

  const updateEmployee = (updatedEmployee) => {
    setEmployees((current) =>
      current.map((employee) =>
        employee.id === updatedEmployee.id ? updatedEmployee : employee,
      ),
    );
  };

  const addEmployee = (employee) => {
    setEmployees((current) => [employee, ...current]);
  };

  return (
    <EmployeeContext.Provider
      value={{ employees, favorites, toggleFavorite, updateEmployee, addEmployee }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  return useContext(EmployeeContext);
}
