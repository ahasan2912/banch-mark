import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: null,
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    selectedProjects: (state, action) => {
      state.projects = action.payload;
    },
  },
});

export const { selectedProjects } = projectSlice.actions;
export default projectSlice.reducer;