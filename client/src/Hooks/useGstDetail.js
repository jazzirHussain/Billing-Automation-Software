import { useEffect, useState } from "react";
import masterGSTInstance from "../Services/Mastergst";
import { useDispatch } from "react-redux";
import { setAlert } from "../Redux/Reducers/globalReducer";

export default function useGstDetail() {

  const [gstDetails, setGstDetails] = useState({});
  const [isGstVerified, setGSTVerified] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch()

  const getGstDetails = async (gstin, setValues) => {
    try {
      let res = {gstin}
      setLoading(true)
      if (gstin.toUpperCase() !== process.env.REACT_APP_UNREGISTERED_GSTIN) {
        console.log('some', gstin, process.env.REACT_APP_UNREGISTERED_GSTIN);
        res = await masterGSTInstance.getGstDetails(gstin)
      }
      setGstDetails(res)
      setGSTVerified(true)
      setLoading(false)
      if (setValues) setValues(res)
      dispatch(setAlert({ message: 'GST Verified succesfully', variant: 'success' }))
    } catch (err) {
      console.log(err);
      dispatch(setAlert({ message: err, variant: 'error' }))
      setGSTVerified(false)
      setLoading(false)
    }
  }

  const clearGstDetails = () => (setGstDetails({}))

  return { gstDetails, getGstDetails, clearGstDetails, isLoading, isGstVerified }
}