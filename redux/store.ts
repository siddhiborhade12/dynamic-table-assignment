import { configureStore } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import tableReducer from "./slices/tableSlice";
import columnReducer from "./slices/columnSlice";

export const store = configureStore({
  reducer: {
    table: tableReducer,
    columns: columnReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
