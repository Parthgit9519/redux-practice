import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/CounterSlicer";

export const store = configureStore({
  reducer: {
    user: counterReducer,
  },
});
