import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Poll } from "../../types";

interface PollState {
  polls: Poll[];
  loading: boolean;
}

const initialState: PollState = {
  polls: [],
  loading: true,
};

const pollSlice = createSlice({
  name: "polls",
  initialState,
  reducers: {
    // Firestore ki realtime listener yahan se polls set karti rehti hai
    setPolls: (state, action: PayloadAction<Poll[]>) => {
      state.polls = action.payload;
      state.loading = false;
    },
  },
});

export const { setPolls } = pollSlice.actions;
export default pollSlice.reducer;
