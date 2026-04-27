import { Alert, Avatar, Box, Button, Container, Snackbar, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link } from 'react-router-dom';

import { styles } from '../../Constants/muiCss';
import Copyright from '../../Components/Common/Copyright';
import callApi from '../../Helper/callApi';
import { useDispatch, useSelector } from 'react-redux';
import ClipLoader from "react-spinners/ClipLoader";
import CheckEmailVerification from '../../Components/Auth/CheckEmailVerification';
import { showLoader } from '../../Redux/Reducers/globalReducer';


function Signup() {

  const [formData, setFormData] = useState({});
  const [showVerification, setShowVerification] = useState(false);
  const [showError, setShowError] = useState(false);
  const isLoderVisible = useSelector((state)=> state.global.isLoaderVisible['signup'])
  const dispatch = useDispatch()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(showLoader('signup'))
    if(!isLoderVisible){
      try{
        const response = await callApi('auth/signup/email',formData)
        setShowVerification(true)
        console.log(response);
      }catch(err){
        setShowError(true)
      }
    }
  };

  return (
    <Container component="main" maxWidth="xs" sx={{...styles?.centreBoxColumn,height:'100vh'}}>
    <Box sx={styles?.centreBoxColumn} >
      <Avatar sx={{ m: 1, bgcolor: 'primary.main' }}>
        <LockOutlinedIcon />
      </Avatar>
      <Typography component="h1" variant="h1">
        Sign Up
      </Typography>
      <Box component="form" sx={{ mt: 1 }} onSubmit={handleSubmit}>
        <Snackbar autoHideDuration={6000} open={showError}>
          <Alert severity="error" sx={{ width: '100%' }}>
            An error occured. Please try again!
          </Alert>
        </Snackbar>
        <TextField
          {...textFieldCommonProps}
          name="username"
          label="Username"
          type="text"
          autoComplete="username"
          onChange={handleChange}
          value={formData['username'] || ''}
          autoFocus
          error={formData['username'] === ""}
          helperText={formData['username'] === "" ? 'Empty field!' : ' '}
        />
        <TextField
          {...textFieldCommonProps}
          label="Email Address"
          name="email"
          autoComplete="email"
          onChange={handleChange}
          value={formData['email'] || ''}
          error={formData['email'] === ""}
          helperText={formData['email'] === "" ? 'Empty field!' : ' '}
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2, fontWeight:'bold', letterSpacing:'2px' }}
          color='primary'
        >
          <Typography fontWeight={600}>Sign Up</Typography>
          <ClipLoader
            color={'white'}
            loading={isLoderVisible}
            cssOverride={{marginLeft:'10px'}}
            size={20}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </Button>
        <Button color='primary'>
          <Link to="/login" variant="body2">
          {"Already have an account?"}
          </Link>
        </Button>
      </Box>
    </Box>
    <Copyright sx={{ mt: 8, mb: 4 }} />
    <CheckEmailVerification showVerification={showVerification} formData={formData}/>
  </Container>
  )
}

const textFieldCommonProps = {
  margin :"normal",
  required: true,
  fullWidth: true,
  sx:{
    fieldset: { borderColor: 'background.light' },
    label: { color: 'background.light' }
  }
}

export default Signup