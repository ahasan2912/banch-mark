import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  section: null,
};

const sectionSlice = createSlice({
  name: "section",
  initialState,
  reducers: {
    sectionInformation: (state, action) => {
      state.section = action.payload;
    },
    removeTargetInfo: (state) => {
      state.section = null;
    },
  },
});

export const { sectionInformation, removeSectionInfo } = sectionSlice.actions;
export default sectionSlice.reducer;