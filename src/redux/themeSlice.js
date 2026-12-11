import { createSlice } from "@reduxjs/toolkit";

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem("teamnestTheme");
    return savedTheme === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not read the saved TeamNest theme.", error);
    return "light";
  }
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
