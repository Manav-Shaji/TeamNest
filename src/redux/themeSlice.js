import { createSlice } from "@reduxjs/toolkit";

function getInitialTheme() {
  if (localStorage.getItem("teamnestTheme") === "dark") {
    return "dark";
  }
  return "light";
}

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: getInitialTheme() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
