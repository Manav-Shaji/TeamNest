import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./employeeSlice.js";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import { initialEmployees } from "../data/employees.js";

const USER_STORAGE_KEY = "teamnest-user-state";
const SESSION_STORAGE_KEY = "teamnest-user";

const store = configureStore({
  reducer: {
    employees: employeeReducer,
    theme: themeReducer,
    user: userReducer,
  },
  preloadedState: { user: loadUserState() },
});

function loadUserState() {
  try {
    const savedState = localStorage.getItem(USER_STORAGE_KEY);
    const state = savedState ? JSON.parse(savedState) : {};
    const users = Array.isArray(state.users)
      ? state.users.filter(
          (user) =>
            user &&
            typeof user.email === "string" &&
            typeof user.password === "string",
        )
      : [];
    const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
    const currentUser = users.find((user) => user.email === savedEmail);
    const savedFavoritesByUser =
      state.favoritesByUser &&
      typeof state.favoritesByUser === "object" &&
      !Array.isArray(state.favoritesByUser)
        ? state.favoritesByUser
        : {};
    const validEmployeeIds = new Set([
      ...initialEmployees.map((employee) => employee.id),
      ...loadSavedEmployeeIds(),
    ]);
    const favoritesByUser = Object.fromEntries(
      Object.entries(savedFavoritesByUser)
        .filter(([, ids]) => Array.isArray(ids))
        .map(([email, ids]) => [
          email,
          [...new Set(ids.filter((id) => validEmployeeIds.has(id)))],
        ]),
    );

    if (!Array.isArray(favoritesByUser.guest)) {
      const oldFavorites = localStorage.getItem("teamnestFavorites");
      const parsedFavorites = oldFavorites ? JSON.parse(oldFavorites) : [];
      favoritesByUser.guest = Array.isArray(parsedFavorites)
        ? [...new Set(parsedFavorites.filter((id) => validEmployeeIds.has(id)))]
        : [];
    }

    return {
      users,
      currentUser: currentUser
        ? { name: currentUser.name, email: currentUser.email }
        : null,
      favoritesByUser,
    };
  } catch (error) {
    console.error("Could not read TeamNest account data.", error);
    return { users: [], currentUser: null, favoritesByUser: {} };
  }
}

function loadSavedEmployeeIds() {
  try {
    const savedEmployees = localStorage.getItem("teamnestEmployees");
    const employees = savedEmployees ? JSON.parse(savedEmployees) : [];
    if (!Array.isArray(employees)) {
      throw new TypeError("Saved TeamNest employee data must be a list.");
    }
    return employees
      .filter((employee) => Number.isSafeInteger(employee?.id))
      .map((employee) => employee.id);
  } catch (error) {
    console.error("Could not read saved TeamNest employee IDs.", error);
    return [];
  }
}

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
  try {
    localStorage.setItem(
      "teamnestEmployees",
      JSON.stringify(state.employees.employees),
    );
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify({
      users: state.user.users,
      favoritesByUser: state.user.favoritesByUser,
    }));
    if (state.user.currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, state.user.currentUser.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    localStorage.setItem("teamnestTheme", state.theme.mode);
  } catch (error) {
    console.error("Could not save TeamNest application state.", error);
  }

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    updateDocumentTheme(currentTheme);
  }
});

export default store;
