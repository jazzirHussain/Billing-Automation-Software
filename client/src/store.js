import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./Redux/Reducers/authReducer";
import globalSlice from "./Redux/Reducers/globalReducer";
import customerSlice from "./Redux/Reducers/customerReducer";
import productSlice from "./Redux/Reducers/productReducer";

export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    global: globalSlice.reducer,
    customer: customerSlice.reducer,
    product: productSlice.reducer
  },
});