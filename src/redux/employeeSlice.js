import { createSlice } from "@reduxjs/toolkit";
import { initialEmployees } from "../data/employees";

function isValidEmployee(employee) {
  return (
    employee !== null &&
    typeof employee === "object" &&
    !Array.isArray(employee) &&
    Number.isSafeInteger(employee.id) &&
    [
      "name",
      "email",
      "phone",
      "jobTitle",
      "department",
      "location",
      "workMode",
      "employmentType",
      "status",
      "joiningDate",
      "manager",
      "image",
    ].every((field) => typeof employee[field] === "string") &&
    Array.isArray(employee.skills) &&
    employee.skills.every((skill) => typeof skill === "string") &&
    Array.isArray(employee.projects) &&
    employee.projects.every((project) => typeof project === "string") &&
    Number.isFinite(employee.rating)
  );
}

function readList(key, fallback, isValidItem) {
  try {
    const savedItems = localStorage.getItem(key);
    const items = savedItems ? JSON.parse(savedItems) : fallback;
    if (!Array.isArray(items)) {
      throw new TypeError(`Saved ${key} data must be a list.`);
    }
    const validItems = items.filter(isValidItem);
    if (validItems.length !== items.length) {
      console.warn(`Some invalid TeamNest ${key} items were ignored.`);
    }
    return validItems;
  } catch (error) {
    console.error(`Could not read TeamNest ${key} data.`, error);
    return fallback;
  }
}

const employees = readList(
  "teamnestEmployees",
  initialEmployees,
  isValidEmployee,
);
const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    employees,
  },
  reducers: {
    employeeAdded(state, action) {
      const nextId = state.employees.length
        ? Math.max(...state.employees.map((employee) => employee.id)) + 1
        : 1;
      state.employees.unshift({ ...action.payload, id: nextId });
    },
    employeeUpdated(state, action) {
      const employeeIndex = state.employees.findIndex(
        (employee) => employee.id === action.payload.id,
      );
      if (employeeIndex !== -1) {
        state.employees[employeeIndex] = action.payload;
      }
    },
    employeeDeleted(state, action) {
      state.employees = state.employees.filter(
        (employee) => employee.id !== action.payload,
      );
    },
  },
});

export const {
  employeeAdded,
  employeeUpdated,
  employeeDeleted,
} = employeeSlice.actions;
export default employeeSlice.reducer;
