import { createSlice } from "@reduxjs/toolkit";
import { employeeDeleted } from "./employeeSlice.js";

export const USER_ROLES = ["admin", "user"];
export const ACCOUNT_STATUSES = ["Active", "Inactive"];

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

// Administrators and the account currently signed in cannot be edited here.
function findEditableAccount(state, email) {
  const account = state.users.find((user) => user.email === email);
  if (!account) return null;
  if (account.email === state.currentUser?.email) return null;
  if (account.role === "admin") return null;
  return account;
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
      const account = findEditableAccount(state, email);
      if (!account) return;
      account.role = role;
    },
    changeAccountStatus(state, action) {
      const { email, status } = action.payload;
      if (!ACCOUNT_STATUSES.includes(status)) {
        return;
      }
      const account = findEditableAccount(state, email);
      if (!account) return;
      account.status = status;
    },
    employeeFavoriteToggled(state, action) {
      const key = getUserKey(state);
      const employeeId = action.payload;
      const favorites = state.favoritesByUser[key] || [];

      // A favorite toggle either removes the existing ID or adds it.
      if (favorites.includes(employeeId)) {
        state.favoritesByUser[key] = favorites.filter((id) => id !== employeeId);
      } else {
        state.favoritesByUser[key] = [...favorites, employeeId];
      }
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
