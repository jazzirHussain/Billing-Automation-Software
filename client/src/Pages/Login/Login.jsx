import { Alert, Avatar, Box, Button, Checkbox, Container, FormControlLabel, Snackbar, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link } from 'react-router-dom';
import { styles } from '../../Constants/muiCss';
import Copyright from '../../Components/Common/Copyright';
import { useSelector } from 'react-redux';
import callApi from '../../Helper/callApi';
import CheckEmailVerification from '../../Components/Auth/CheckEmailVerification';


function Login() {

  const [email, setEmail] = useState()
  const [showError, setShowError] = useState(false);
  const isLoderVisible = useSelector((state)=> state.global.isLoaderVisible['signup'])
  const [showVerification, setShowVerification] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!isLoderVisible){
      try{
        await callApi('auth/login/email',{email})
        setShowVerification(true)
      }catch(err){
        console.log(err);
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
        Sign in
      </Typography>
      <Snackbar autoHideDuration={6000} open={showError}>
        <Alert severity="error" sx={{ width: '100%' }}>
          An error occured. Please try again!
        </Alert>
      </Snackbar>
      <Box component="form" sx={{ mt: 1 }} onSubmit={handleSubmit}>
        <TextField
          margin="normal"
          required
          fullWidth
          id="email"
          label="Email Address"
          name="email"
          autoComplete="email"
          autoFocus
          sx={{
            fieldset: { borderColor: 'background.light' },
            label: { color: 'primary.main' }
          }}
          onChange={e=>{setEmail(e.target.value)}}
          value={email}
          error={email === ""}
          helperText={email === "" ? 'Empty field!' : ' '}
        />
        <FormControlLabel
          sx={{width:'100%'}}
          control={<Checkbox value="remember" color="primary" sx={{color: 'background.light'}} />}
          label="Remember me"
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2 }}
          color='primary'
        >
          Sign In
        </Button>
        <Button color='primary'>
          <Link to="/signup" variant="body2">
          {"Don't have an account?"}
          </Link>
        </Button>
      </Box>
    </Box>
    <Copyright sx={{ mt: 8, mb: 4 }} />
    <CheckEmailVerification showVerification={showVerification} formData={{email}}/>
  </Container>
  )
}

export default Login