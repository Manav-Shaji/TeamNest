import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./employeeSlice.js";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import { initialEmployees } from "../data/employees.js";

const USER_STORAGE_KEY = "teamnest-user-state";
const SESSION_STORAGE_KEY = "teamnest-user";
const EMPLOYEE_STORAGE_KEY = "teamnestEmployees";

function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

const savedState = loadFromStorage(USER_STORAGE_KEY, {
  users: [],
  favoritesByUser: {},
});
const savedUsers = (savedState.users || []).map((user) => ({
  ...user,
  role: user.role || "user",
  status: user.status || "Active",
}));
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const account = savedUsers.find(
  (user) => user.email === savedEmail && user.status !== "Inactive",
);
const savedEmployees = loadFromStorage(EMPLOYEE_STORAGE_KEY, []);
const employeeIds = [];
for (const employee of initialEmployees) employeeIds.push(employee.id);
for (const employee of savedEmployees) employeeIds.push(employee.id);
const savedFavoritesByUser = savedState.favoritesByUser || {};
const favoritesByUser = {};
for (const email in savedFavoritesByUser) {
  const uniqueIds = [];
  for (const id of savedFavoritesByUser[email]) {
    if (employeeIds.includes(id) && !uniqueIds.includes(id)) {
      uniqueIds.push(id);
    }
  }
  favoritesByUser[email] = uniqueIds;
}
if (!favoritesByUser.guest) {
  const legacyFavorites = loadFromStorage("teamnestFavorites", []);
  const uniqueFavorites = [];
  for (const id of legacyFavorites) {
    if (employeeIds.includes(id) && !uniqueFavorites.includes(id)) {
      uniqueFavorites.push(id);
    }
  }
  favoritesByUser.guest = uniqueFavorites;
}
const initialUserState = {
  users: savedUsers,
  currentUser: account
    ? {
        name: account.name,
        email: account.email,
        role: account.role,
        status: account.status,
      }
    : null,
  favoritesByUser,
};
const store = configureStore({
  reducer: { employees: employeeReducer, theme: themeReducer, user: userReducer },
  preloadedState: { user: initialUserState },
});
let currentTheme = store.getState().theme.mode;
function updateDocumentTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#111827" : "#2563eb");
}
updateDocumentTheme(currentTheme);
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem(EMPLOYEE_STORAGE_KEY, JSON.stringify(state.employees.employees));
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify({
    users: state.user.users,
    favoritesByUser: state.user.favoritesByUser,
  }));
  if (state.user.currentUser) localStorage.setItem(SESSION_STORAGE_KEY, state.user.currentUser.email);
  else localStorage.removeItem(SESSION_STORAGE_KEY);
  localStorage.setItem("teamnestTheme", state.theme.mode);

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    updateDocumentTheme(currentTheme);
  }
});

export default store;
