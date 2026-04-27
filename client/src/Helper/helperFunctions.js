import apiUrls from "../Constants/apiUrls";
import callApi from "./callApi";
import { login, setAllGstins } from "../Redux/Reducers/authReducer";
import { hideLoader, showLoader } from "../Redux/Reducers/globalReducer";

export function getUser(loader){
  return async dispatch =>{
    const response = await callApi(apiUrls.getUser,{},'get');
    dispatch(login(response.user))
    loader && dispatch(hideLoader(loader))
  }
}

export function getAllGstins(loader){
  return async dispatch =>{
    dispatch(showLoader('addGst'))
    const response = await callApi(apiUrls.getAllGstins,{},'get');
    dispatch(setAllGstins(response.data.gstins))
    dispatch(hideLoader('addGst'))
  }
}