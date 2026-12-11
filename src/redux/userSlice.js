import { createSlice } from "@reduxjs/toolkit";
import { employeeDeleted } from "./employeeSlice.js";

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
      state.users.push(action.payload);
    },
    userLoggedIn(state, action) {
      state.currentUser = action.payload;
    },
    userLoggedOut(state) {
      state.currentUser = null;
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
  employeeFavoriteToggled,
} = userSlice.actions;
export default userSlice.reducer;
