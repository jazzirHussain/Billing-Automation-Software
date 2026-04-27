import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoaderVisible: {
    signup: false,
    addGst: false,
    gstVerify: false,
    global: false
  },
  alert: {message:'', variant:'success'},
  requestStatus: null
};
const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    showLoader: (state, action) => {
      state.isLoaderVisible[action.payload || 'global'] = true
    },
    hideLoader: (state, action) => {
      state.isLoaderVisible[action.payload || 'global'] = false
    },
    setAlert: (state, action) => {
      state.alert = {message: action.payload.message || '', variant: action.payload.variant || 'success'}
    },
    setRequestStatus: (state, action)=>{
      state.requestStatus = action.payload
    }
  },
});

export const { showLoader, hideLoader, setAlert, setRequestStatus } = globalSlice.actions;
export default globalSlice
