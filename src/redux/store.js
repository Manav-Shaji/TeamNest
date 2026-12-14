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
const savedUsers = savedState.users || [];
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const account = savedUsers.find((user) => user.email === savedEmail);
const savedEmployees = loadFromStorage(EMPLOYEE_STORAGE_KEY, []);
const employeeIds = [
  ...initialEmployees.map((employee) => employee.id),
  ...savedEmployees.map((employee) => employee.id),
];
const savedFavoritesByUser = savedState.favoritesByUser || {};
const favoritesByUser = {};

for (const email of Object.keys(savedFavoritesByUser)) {
  favoritesByUser[email] = [
    ...new Set(
      savedFavoritesByUser[email].filter((id) => employeeIds.includes(id)),
    ),
  ];
}

if (!favoritesByUser.guest) {
  favoritesByUser.guest = [
    ...new Set(
      loadFromStorage("teamnestFavorites", []).filter((id) =>
        employeeIds.includes(id),
      ),
    ),
  ];
}

const initialUserState = {
  users: savedUsers,
  currentUser: account ? { name: account.name, email: account.email } : null,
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
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "dark" ? "#111827" : "#2563eb");
  }
}

updateDocumentTheme(currentTheme);

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem(EMPLOYEE_STORAGE_KEY, JSON.stringify(state.employees.employees));
  localStorage.setItem(
    USER_STORAGE_KEY,
    JSON.stringify({
      users: state.user.users,
      favoritesByUser: state.user.favoritesByUser,
    }),
  );
  if (state.user.currentUser) {
    localStorage.setItem(SESSION_STORAGE_KEY, state.user.currentUser.email);
  } else {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
  localStorage.setItem("teamnestTheme", state.theme.mode);

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    updateDocumentTheme(currentTheme);
  }
});

export default store;
