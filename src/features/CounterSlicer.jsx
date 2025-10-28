import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "user",
  initialState: {
    name: "",
    number: "",
  },
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    setNumber: (state, action) => {
      state.number = Number(action.payload);
    },
     increment: (state) => {
      state.number += 1;
    },
    decrement: (state) => {
      state.number -= 1;
    },
  },
});

export const { setName, setNumber,increment,decrement } = counterSlice.actions;
export default counterSlice.reducer;
