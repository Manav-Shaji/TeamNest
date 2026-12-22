import { createSlice } from "@reduxjs/toolkit";
import { employeeDeleted } from "./employeeSlice.js";

export const USER_ROLES = ["admin", "user"];
export const ACCOUNT_STATUSES = ["Active", "Inactive"];

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
    favoritesByUser: {},
  },
  reducers: {
    userRegistered(state, action) {
      state.users.push({
        ...action.payload,
        role: action.payload.role || "user",
        status: action.payload.status || "Active",
      });
    },
    userLoggedIn(state, action) {
      state.currentUser = action.payload;
    },
    userLoggedOut(state) {
      state.currentUser = null;
    },
    changeAccountRole(state, action) {
      const { email, role } = action.payload;
      if (!USER_ROLES.includes(role)) {
        return;
      }
      const account = state.users.find((user) => user.email === email);
      if (
        !account ||
        account.email === state.currentUser?.email ||
        account.role === "admin"
      ) {
        return;
      }
      account.role = role;
    },
    changeAccountStatus(state, action) {
      const { email, status } = action.payload;
      if (!ACCOUNT_STATUSES.includes(status)) {
        return;
      }
      const account = state.users.find((user) => user.email === email);
      if (
        !account ||
        account.email === state.currentUser?.email ||
        account.role === "admin"
      ) {
        return;
      }
      account.status = status;
    },
    employeeFavoriteToggled(state, action) {
      const key = getUserKey(state);
      const favorites = state.favoritesByUser[key] || [];
      state.favoritesByUser[key] = favorites.includes(action.payload)
        ? favorites.filter((id) => id !== action.payload)
        : [...favorites, action.payload];
    },
  },
  extraReducers(builder) {
    builder.addCase(employeeDeleted, (state, action) => {
      Object.keys(state.favoritesByUser).forEach((key) => {
        state.favoritesByUser[key] = state.favoritesByUser[key].filter(
          (employeeId) => employeeId !== action.payload,
        );
      });
    });
  },
});

export const {
  userRegistered,
  userLoggedIn,
  userLoggedOut,
  changeAccountRole,
  changeAccountStatus,
  employeeFavoriteToggled,
} = userSlice.actions;
export default userSlice.reducer;
