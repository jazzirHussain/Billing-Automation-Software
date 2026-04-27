import { Avatar, Box, Button, Typography } from '@mui/material'
import React from 'react'
import { styles } from '../../Constants/muiCss'
import DraftsTwoToneIcon from '@mui/icons-material/DraftsTwoTone';
import { Link } from 'react-router-dom';
import Copyright from '../Common/Copyright';

function CheckEmailVerification({showVerification, formData:{username, email}}) {
  return (
    // <div className={`verification-component ${showVerification && 'slide-in'}`}>CheckEmailVerification</div>
    <Box className={`verification-component ${showVerification && 'slide-in'}`} sx={{...styles.centreBoxColumn,backgroundColor: 'background.default'}}>
      <Box sx={{...styles.centreBoxColumn, gap:'20px'}}>
        <Avatar sx={{ m: 1, bgcolor: 'primary.main', width:'80px', height:'80px' }}>
          <DraftsTwoToneIcon sx={{fontSize:'40px'}} />
        </Avatar>
        <Typography variant='h1'>Verification Email has been sent!</Typography>
        <Typography sx={{lineHeight:'25px'}}>{username ? <strong>{username}, to'</strong>:'To'} start using swiftGST, we need to verify your <br /> email ID <strong>{email}</strong></Typography>
        <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, fontWeight:'bold', letterSpacing:'2px' }}
            color='primary'
          >
            <Link to="https://gmail.com" target="_blank" variant="body2"> Verify Email </Link>
          </Button>
      </Box>
      <Copyright sx={{ mt: 8, mb: 4 }} />
    </Box>
  )
}

export default CheckEmailVerification