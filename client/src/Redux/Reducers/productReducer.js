import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import productApi from "../../Services/Api/Product";
import apiUrls from "../../Constants/apiUrls";
import { hideLoader, setAlert, setRequestStatus, showLoader } from "./globalReducer";

const initialItem = {
  name: '',
  hsnCode: '',
  rate: 0,
  unit: '',
  auxillaryUnit: '',
  hasAuxillaryUnit: '',
  auxillaryUnitValue: 1,
  userId: ''
}
const initialState = {
  items: [],
  lastRefKey: 0,
  total: 0,
  item: initialItem

};

const addProductThunk = createAsyncThunk(
  apiUrls.addProduct,
  async (product, thunkApi) => {
    try {
      thunkApi.dispatch(showLoader('addGst'))
      await productApi.add(product)
      thunkApi.dispatch(hideLoader('addGst'))
      thunkApi.dispatch(setAlert({ message: 'Product created' }))
      return product
    } catch (err) {
      thunkApi.dispatch(setAlert({ message: err, variant: 'error' }))
      thunkApi.dispatch(hideLoader('addGst'))
    }
  }
)

const editProductByGstin = createAsyncThunk(
  apiUrls.editProduct,
  async (product, thunkApi) => {
    try {
      thunkApi.dispatch(showLoader())
      await productApi.edit(product)
      thunkApi.dispatch(hideLoader())
      thunkApi.dispatch(setAlert({ message: 'Product updated' }))
      return product
    } catch (err) {
      thunkApi.dispatch(setAlert({ message: err, variant: 'error' }))
      thunkApi.dispatch(hideLoader())
    }
  }
)

const getAllProducts = createAsyncThunk(
  apiUrls.getAllProducts,
  async (_, thunkApi) => {
    try {
      const state = thunkApi.getState()
      thunkApi.dispatch(showLoader())
      const products = await productApi.getAll(state.product.lastRefKey)
      thunkApi.dispatch(hideLoader())
      return products
    } catch (err) {
      console.log(err);
      thunkApi.dispatch(hideLoader())
      thunkApi.dispatch(setRequestStatus(err))
      throw err
    }
  }
)


const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    getProductById: (state, action) => {
      state.item = state.items.find(item => (item._id === action.payload)) || {}
    }
  },
  extraReducers: {
    [getAllProducts.fulfilled]: (state, { payload }) => {
      if (state.lastRefKey !== payload.lastRefKey) {
        state.items = [...state.items, ...payload.items]
        state.lastRefKey = payload.lastRefKey ? payload.lastRefKey : state.lastRefKey
        state.total = payload.total ? payload.total : state.total
      }
    },
    [addProductThunk.fulfilled]: (state, { payload }) => {
      state.items = [...state.items, payload]
      state.lastRefKey += 1
      state.total += 1
    },
    [editProductByGstin.fulfilled]: (state, { payload }) => {
      const index = state.items.findIndex(el => (el.gstin === payload.gstin))
      if (index !== -1) state.items[index] = payload
    }
  }
});

export { addProductThunk, getAllProducts, editProductByGstin };
export const { getProductById } = productSlice.actions
export default productSlice
