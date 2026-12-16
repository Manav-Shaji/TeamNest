import { createSlice } from "@reduxjs/toolkit";
import { initialEmployees } from "../data/employees";

function readList(key, fallback) {
  try {
    const savedItems = localStorage.getItem(key);
    return JSON.parse(savedItems) || fallback;
  } catch {
    return fallback;
  }
}
const employees = readList("teamnestEmployees", initialEmployees);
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
