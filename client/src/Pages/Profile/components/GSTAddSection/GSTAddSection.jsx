import React, { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import GSTAddSectionMobile from './GSTAddSectionMobile';
import GSTAddSectionBrowser from './GSTAddSectionBrowser';
import { useDispatch, useSelector } from 'react-redux';
import { getAllGstins } from '../../../../Helper/helperFunctions';
import { Alert, Avatar, Box, Snackbar, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import GSTAddForm from './GSTAddForm.jsx';

function GSTAddSection() {

  const dispatch = useDispatch()
  const gstins = useSelector(state => state.user.allGstins)
  const isMobile = useMediaQuery('(max-width: 700px)');

  const [open, setOpen] = useState(false)
  const [alert, setAlert] = useState(null)

  useEffect(() => {
    console.log(gstins);
    if(!gstins){

      dispatch(getAllGstins())
    }
    // eslint-disable-next-line
  }, [])

  const handleClickOpen = ()=>{
    setOpen(true)
  }


  return (
    <Box width={'100%'}>
      <Stack justifyContent='space-between' direction='row' alignItems='center' mb={3}>
        <Typography variant='h2' padding='10px'  paddingLeft={0} textAlign='start'  borderBottom={1} borderColor='grey.500'>GSTins</Typography>
        <Avatar sx={{ mb: 1, bgcolor: 'secondary.main', cursor:'pointer'}} onClick={handleClickOpen}><AddIcon fontSize='medium'/></Avatar>
      </Stack>

      {isMobile ? <GSTAddSectionMobile /> : <GSTAddSectionBrowser handleClickOpen={handleClickOpen} />}
      
      <GSTAddForm open={open} setOpen={setOpen} setAlert={setAlert} />
      <Snackbar autoHideDuration={3000} open={alert} onClose={()=>{setAlert(null)}}>
        <Alert icon={false} severity="info" sx={{ width: '100%' }}>
          {alert}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default GSTAddSection