import { Box, Typography } from '@mui/material';
import React from 'react'
import { useProSidebar } from 'react-pro-sidebar';

function StyledLogo() {
const { collapseSidebar } = useProSidebar();

  return (
    <Box display='flex' alignItems='center' style={{ marginBottom: '24px', marginTop: '16px' }} padding='0 20px'>
      <p className='logo' onClick={()=>{collapseSidebar()}}>S</p>
      <Typography color='primary' fontSize='25px' letterSpacing='2px' textAlign='start' fontWeight='bold' overflow='hidden'>swiftGST</Typography>
    </Box>
  )
}

export default StyledLogo