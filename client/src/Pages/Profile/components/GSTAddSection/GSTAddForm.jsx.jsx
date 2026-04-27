import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import { CircularProgress, Grid } from '@mui/material';
import FieldGenerator from '../../../../Components/Common/FieldGenerator';
import { gstinField } from '../../../../Constants/Fields/gstinFields';
import callApi from '../../../../Helper/callApi';
import apiUrls from '../../../../Constants/apiUrls';
import { useDispatch, useSelector } from 'react-redux';
import { getAllGstins } from '../../../../Helper/helperFunctions';
import { hideLoader, showLoader } from '../../../../Redux/Reducers/globalReducer';
import masterGSTInstance from '../../../../Services/Mastergst';

export default function GSTAddForm({setOpen, open, setAlert}) {

  const [gstDetails, setGstDetails] = useState({})
  const [gsTin, setGsTin] = useState(null)
  const dispatch = useDispatch()
  const loading = useSelector(state => state.global.isLoaderVisible['gstVerify'])

  const handleVerify = async ()=>{
    if(!gsTin) return setAlert('Provide valid gstin!');
    if(loading) return
    try{
      dispatch(showLoader('gstVerify'))
      const res = await masterGSTInstance.getGstDetails(gsTin)
      dispatch(hideLoader('gstVerify'))
      if(!res) return setAlert('GS Tin doesnt exist or is invalid! ')
      if(res.error) return setAlert(res.error.message)
      setGstDetails(res.data)
    }catch(err){
      setAlert(err.message || 'An error occured. Please try again!')
    }
  }

  const handleClose = () => {
    setOpen(false);
    setGstDetails({})
    setGsTin(null)
  };

  const handleAdd = async ()=>{
    try{
      const res = await callApi(apiUrls.addGstDetail,gstDetails)
      res.message && setAlert(res.message)
      dispatch(getAllGstins())
    }catch(err){
      setAlert(err.message || 'An error occured. Please try again!')
    }
    setOpen(false)
    setGstDetails({})
    setGsTin(null)
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth>
      <DialogContent sx={{padding:3,paddingTop:3}}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
            autoFocus
            id='gstin'
            label='GSTin'
            type='text'
            fullWidth
            variant='filled'
            value={gsTin || ''}
            onChange={e=>{setGsTin(e.target.value)}}
            inputProps={{readOnly:gstDetails.gstin ? true : false}}
          />
          </Grid>
          {Object.keys(gstDetails).length > 0 && <FieldGenerator formFields={gstinField} formData={gstDetails} setFormData={setGstDetails} />}
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        { Object.keys(gstDetails).length === 0 
          ? 
          <>
          <Button onClick={handleVerify}>Verify</Button>
          {loading && <CircularProgress color="primary" size={20} />} 
          </>
          : 
          <Button onClick={handleAdd}>Add</Button>
        }
      </DialogActions>
     
    </Dialog>
  );
}