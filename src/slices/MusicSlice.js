import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filter: "all",
};

const musicSlice = createSlice({
  name: "music",
  initialState,
  reducers: {
    setMusicFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { setMusicFilter } = musicSlice.actions;
export default musicSlice.reducer;
