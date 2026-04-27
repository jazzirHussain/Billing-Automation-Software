import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiUrls from "../../Constants/apiUrls";
import customerApi from "../../Services/Api/Customer";
import { hideLoader, setAlert, setRequestStatus, showLoader } from "./globalReducer";

const initialState = {
  items: [],
  lastRefKey: 0,
  total: 0,
  item: {}
};

const addCustomerThunk = createAsyncThunk(
  apiUrls.addCustomer,
  async (customer, thunkApi) => {
    try {
      thunkApi.dispatch(showLoader('addGst'))
      await customerApi.add(customer)
      thunkApi.dispatch(hideLoader('addGst'))
      thunkApi.dispatch(setAlert({ message: 'Customer created' }))
      return customer
    } catch (err) {
      thunkApi.dispatch(setAlert({ message: err, variant: 'error' }))
      thunkApi.dispatch(hideLoader('addGst'))
    }
  }
)

const editCustomerByGstin = createAsyncThunk(
  apiUrls.editCustomer,
  async (customer, thunkApi) => {
    try {
      thunkApi.dispatch(showLoader())
      await customerApi.editCustomerByGstin(customer)
      thunkApi.dispatch(hideLoader())
      thunkApi.dispatch(setAlert({ message: 'Customer updated' }))
      return customer
    } catch (err) {
      thunkApi.dispatch(setAlert({ message: err, variant: 'error' }))
      thunkApi.dispatch(hideLoader())
    }
  }
)

const getAllCustomers = createAsyncThunk(
  apiUrls.getAllCustomers,
  async (_, thunkApi) => {
    try {
      const state = thunkApi.getState()
      thunkApi.dispatch(showLoader())
      const customers = await customerApi.getAll(state.customer.lastRefKey)
      thunkApi.dispatch(hideLoader())
      return customers
    } catch (err) {
      console.log(err);
      thunkApi.dispatch(hideLoader())
      thunkApi.dispatch(setRequestStatus(err))
      throw err
    }
  }
)

// const getCustomerByGstin = createAsyncThunk(
//   apiUrls.getCustomer,
//   async (gstin,thunkApi) => {
//     try {
//       thunkApi.dispatch(showLoader())
//       const customer = await customerApi.getByGstin(gstin)
//       thunkApi.dispatch(hideLoader())
//       return customer
//     } catch (err) {
//       thunkApi.dispatch(hideLoader())
//       thunkApi.dispatch(setRequestStatus(err))
//       throw err
//     }
//   }
// )

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    getCustomerByGstin: (state, action) => {
      state.item = state.items.find(item => (item._id === action.payload)) || {}
    }
  },
  extraReducers: {
    [getAllCustomers.fulfilled]: (state, { payload }) => {
      if (state.lastRefKey !== payload.lastRefKey) {
        state.items = [...state.items, ...payload.items]
        state.lastRefKey = payload.lastRefKey ? payload.lastRefKey : state.lastRefKey
        state.total = payload.total ? payload.total : state.total
      }
    },
    [addCustomerThunk.fulfilled]: (state, { payload }) => {
      state.items = [...state.items, payload]
      state.lastRefKey += 1
      state.total += 1
    },
    [editCustomerByGstin.fulfilled]: (state, { payload }) => {
      const index = state.items.findIndex(el => (el.gstin === payload.gstin))
      if (index !== -1) state.items[index] = payload
    }
  }
});

export { addCustomerThunk, getAllCustomers, editCustomerByGstin };
export const { getCustomerByGstin } = customerSlice.actions
export default customerSlice
