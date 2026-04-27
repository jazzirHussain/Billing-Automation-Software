import { createSlice } from "@reduxjs/toolkit";

const initialState = { user: { _id:"", name: "", email: "", gstins: [], plan : {}, activeGstin: 0 }, isLoggedIn: false, allGstins: null };
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state,action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    logout: (state,action) => {
      state.user = initialState.user;
      state.isLoggedIn = false;
    },
    setAllGstins: (state, action) => {
      state.allGstins = action.payload
    }
  },
});

export const { login,logout, setAllGstins } = userSlice.actions;
export default userSlice
